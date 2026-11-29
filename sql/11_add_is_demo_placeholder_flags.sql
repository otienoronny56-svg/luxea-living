-- ============================================================================
-- LUXEA LIVING — MIGRATION 11: ADDITIVE PLACEHOLDER (is_demo) FLAGS
-- Strictly additive (zero data loss). Separates public placeholder catalog
-- records from real production metrics in the Super Admin Console.
-- ============================================================================

ALTER TABLE public.lux_properties
  ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.lux_hosts
  ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.lux_laundry_partners
  ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.lux_waitlist
  ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.lux_host_waitlist
  ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.lux_profiles
  ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;

-- Mark all existing pre-launch seeded/placeholder catalog records as is_demo = true
-- so they remain visible on the public site while Admin KPIs start from 0.
UPDATE public.lux_properties SET is_demo = true WHERE is_demo = false;
UPDATE public.lux_hosts SET is_demo = true WHERE is_demo = false;
UPDATE public.lux_laundry_partners SET is_demo = true WHERE is_demo = false;
