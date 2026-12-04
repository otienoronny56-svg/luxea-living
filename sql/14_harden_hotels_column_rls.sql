-- ============================================================================
-- LUXEA LIVING — MIGRATION 14: HARDEN LUX_HOTELS COLUMN PRIVILEGES & RLS
-- Strictly non-destructive. Revokes sensitive financial/PII column reads from
-- anon on lux_hotels and splits anon vs authenticated SELECT policies so anon
-- never invokes private.is_admin().
-- ============================================================================

REVOKE ALL ON public.lux_hotels FROM anon;
GRANT SELECT (
  id, ref_id, name, slug, area, city, star_rating, rating, reviews_count,
  description, amenities, cover_image_url, gallery_urls, phone,
  status, is_available, is_demo, created_at
) ON public.lux_hotels TO anon;

REVOKE INSERT, UPDATE, DELETE ON public.lux_hotel_rooms FROM anon;
GRANT SELECT ON public.lux_hotel_rooms TO anon;

DROP POLICY IF EXISTS "lux_hotels_public_read" ON public.lux_hotels;

CREATE POLICY "lux_hotels_anon_public_read" ON public.lux_hotels
  FOR SELECT TO anon
  USING (status = 'approved');

CREATE POLICY "lux_hotels_auth_read" ON public.lux_hotels
  FOR SELECT TO authenticated
  USING (status = 'approved' OR user_id = (SELECT auth.uid()) OR private.is_admin());
