-- ============================================================================
-- LUXEA LIVING — MIGRATION 12: LAUNDRY PARTNER MEDIA (LOGOS & GALLERY)
-- Strictly additive (zero data loss). Adds logo_url, cover_image_url, and
-- gallery_urls to public.lux_laundry_partners and seeds free luxury Unsplash
-- imagery for existing placeholder partners.
-- ============================================================================

ALTER TABLE public.lux_laundry_partners
  ADD COLUMN IF NOT EXISTS logo_url TEXT,
  ADD COLUMN IF NOT EXISTS cover_image_url TEXT,
  ADD COLUMN IF NOT EXISTS gallery_urls JSONB DEFAULT '[]'::jsonb;
