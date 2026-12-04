-- ============================================================================
-- LUXEA LIVING — MIGRATION 15: MULTI-ANGLE HOTEL ROOM GALLERIES (UP TO 12)
-- Strictly additive. Allows each individual hotel room category to store up to
-- 12 same-room multi-angle photos in gallery_urls.
-- ============================================================================

ALTER TABLE public.lux_hotel_rooms
  ADD COLUMN IF NOT EXISTS gallery_urls JSONB NOT NULL DEFAULT '[]'::jsonb;
