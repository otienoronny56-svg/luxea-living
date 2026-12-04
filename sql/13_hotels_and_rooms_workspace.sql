-- ============================================================================
-- LUXEA LIVING — MIGRATION 13: HOTELS, ROOM INVENTORY & RESERVATIONS WORKSPACE
-- Strictly additive (zero data loss). Separates Hotels (multi-room inventory,
-- room categories, meal plans, front-desk reservations) from Hosts (Airbnb /
-- private residences & villas).
-- ============================================================================

-- 1. Additive demo flags on bookings & laundry orders so test E2E flows stay isolated
ALTER TABLE public.lux_bookings
  ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.lux_laundry_orders
  ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;

-- 2. Hotel Partners Table
CREATE TABLE IF NOT EXISTS public.lux_hotels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ref_id text UNIQUE NOT NULL,
  user_id uuid,
  name text NOT NULL,
  slug text UNIQUE,
  area text NOT NULL DEFAULT 'Westlands, Nairobi',
  city text NOT NULL DEFAULT 'Nairobi',
  star_rating integer NOT NULL DEFAULT 5,
  rating numeric(3,2) NOT NULL DEFAULT 4.95,
  reviews_count integer NOT NULL DEFAULT 24,
  description text,
  amenities jsonb NOT NULL DEFAULT '["Infinity Pool","Executive Lounge","Full-Service Spa","Airport Chauffeur","High-Speed Fiber"]'::jsonb,
  cover_image_url text,
  gallery_urls jsonb NOT NULL DEFAULT '[]'::jsonb,
  contact_person text,
  phone text,
  email text,
  mpesa_number text,
  bank_name text,
  bank_account_number text,
  status text NOT NULL DEFAULT 'approved' CHECK (status IN ('pending', 'approved', 'suspended')),
  is_available boolean NOT NULL DEFAULT true,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_lux_hotels_user_id ON public.lux_hotels (user_id);
CREATE INDEX IF NOT EXISTS idx_lux_hotels_status ON public.lux_hotels (status);

-- 3. Hotel Room Categories & Multi-Unit Inventory
CREATE TABLE IF NOT EXISTS public.lux_hotel_rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hotel_id uuid NOT NULL REFERENCES public.lux_hotels(id) ON DELETE CASCADE,
  name text NOT NULL,
  room_code text,
  price_per_night_kes numeric(12,2) NOT NULL DEFAULT 25000,
  total_units integer NOT NULL DEFAULT 10,
  available_units integer NOT NULL DEFAULT 10,
  max_guests integer NOT NULL DEFAULT 2,
  meal_plan text NOT NULL DEFAULT 'Bed & Breakfast',
  specs text,
  image_url text,
  is_available boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_lux_hotel_rooms_hotel_id ON public.lux_hotel_rooms (hotel_id);

-- 4. Hotel Front-Desk Room Reservations
CREATE TABLE IF NOT EXISTS public.lux_hotel_reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_code text UNIQUE NOT NULL,
  hotel_id uuid NOT NULL REFERENCES public.lux_hotels(id) ON DELETE CASCADE,
  room_id uuid REFERENCES public.lux_hotel_rooms(id) ON DELETE SET NULL,
  room_name text NOT NULL,
  rooms_booked integer NOT NULL DEFAULT 1,
  guest_user_id uuid,
  guest_name text NOT NULL,
  guest_phone text,
  guest_email text,
  guests_count integer NOT NULL DEFAULT 2,
  meal_plan text DEFAULT 'Bed & Breakfast',
  check_in date NOT NULL,
  check_out date NOT NULL,
  nights integer GENERATED ALWAYS AS (GREATEST(1, (check_out - check_in))) STORED,
  total_kes numeric(12,2) NOT NULL DEFAULT 0,
  amount_paid_kes numeric(12,2) NOT NULL DEFAULT 0,
  payment_status text NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'deposit', 'paid', 'refunded')),
  source text NOT NULL DEFAULT 'luxea' CHECK (source IN ('luxea', 'walk_in', 'whatsapp', 'corporate', 'ota')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'checked_in', 'checked_out', 'cancelled')),
  special_requests text,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT chk_lux_hotel_res_dates CHECK (check_out >= check_in)
);

CREATE INDEX IF NOT EXISTS idx_lux_hotel_res_hotel_id ON public.lux_hotel_reservations (hotel_id, created_at DESC);

-- Auto-code & safe defaults trigger for hotel reservations
CREATE OR REPLACE FUNCTION public.lux_hotel_reservations_before_write()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_is_owner boolean := false;
BEGIN
  NEW.updated_at := now();
  IF NEW.reservation_code IS NULL OR length(trim(NEW.reservation_code)) = 0 THEN
    NEW.reservation_code := 'LXR-' || to_char(now(), 'YYMMDD') || '-' || upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 4));
  END IF;

  IF auth.uid() IS NOT NULL THEN
    SELECT EXISTS (
      SELECT 1 FROM public.lux_hotels h WHERE h.id = NEW.hotel_id AND h.user_id = auth.uid()
    ) INTO v_is_owner;
  END IF;

  IF TG_OP = 'INSERT' AND NOT private.is_admin() AND NOT v_is_owner THEN
    NEW.source := 'luxea';
    NEW.status := 'pending';
    NEW.amount_paid_kes := 0;
    NEW.payment_status := 'unpaid';
    IF auth.uid() IS NOT NULL THEN
      NEW.guest_user_id := auth.uid();
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER trg_lux_hotel_reservations_before_write
  BEFORE INSERT OR UPDATE ON public.lux_hotel_reservations
  FOR EACH ROW
  EXECUTE FUNCTION public.lux_hotel_reservations_before_write();

-- RLS Policies
ALTER TABLE public.lux_hotels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lux_hotel_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lux_hotel_reservations ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.lux_hotels TO anon, authenticated;
GRANT INSERT, UPDATE ON public.lux_hotels TO authenticated;
GRANT SELECT ON public.lux_hotel_rooms TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.lux_hotel_rooms TO authenticated;
GRANT INSERT ON public.lux_hotel_reservations TO anon, authenticated;
GRANT SELECT, UPDATE ON public.lux_hotel_reservations TO authenticated;

DO $$ BEGIN
  CREATE POLICY "lux_hotels_public_read" ON public.lux_hotels
    FOR SELECT TO anon, authenticated
    USING (status = 'approved' OR user_id = (SELECT auth.uid()) OR private.is_admin());
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "lux_hotels_owner_write" ON public.lux_hotels
    FOR ALL TO authenticated
    USING (user_id = (SELECT auth.uid()) OR private.is_admin())
    WITH CHECK (user_id = (SELECT auth.uid()) OR private.is_admin());
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "lux_hotel_rooms_public_read" ON public.lux_hotel_rooms
    FOR SELECT TO anon, authenticated
    USING (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "lux_hotel_rooms_owner_write" ON public.lux_hotel_rooms
    FOR ALL TO authenticated
    USING (
      EXISTS (SELECT 1 FROM public.lux_hotels h WHERE h.id = hotel_id AND h.user_id = (SELECT auth.uid()))
      OR private.is_admin()
    )
    WITH CHECK (
      EXISTS (SELECT 1 FROM public.lux_hotels h WHERE h.id = hotel_id AND h.user_id = (SELECT auth.uid()))
      OR private.is_admin()
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "lux_hotel_res_guest_insert" ON public.lux_hotel_reservations
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "lux_hotel_res_select" ON public.lux_hotel_reservations
    FOR SELECT TO authenticated
    USING (
      guest_user_id = (SELECT auth.uid())
      OR EXISTS (SELECT 1 FROM public.lux_hotels h WHERE h.id = hotel_id AND h.user_id = (SELECT auth.uid()))
      OR private.is_admin()
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE POLICY "lux_hotel_res_owner_update" ON public.lux_hotel_reservations
    FOR UPDATE TO authenticated
    USING (
      EXISTS (SELECT 1 FROM public.lux_hotels h WHERE h.id = hotel_id AND h.user_id = (SELECT auth.uid()))
      OR private.is_admin()
    )
    WITH CHECK (
      EXISTS (SELECT 1 FROM public.lux_hotels h WHERE h.id = hotel_id AND h.user_id = (SELECT auth.uid()))
      OR private.is_admin()
    );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
