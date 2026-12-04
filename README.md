# Luxea Living — Luxury Residences, Partner Hotels & Concierge Valet

Curated luxury villas, penthouses, 5-star partner hotels, and doorstep laundry valet across Kenya.

## Platform Routes & Standalone SaaS Workspaces
- `/` (`index.html`): Main landing page, featured residences showcase, and VIP waitlist.
- `/stays` (`stays/`): Residences & Airbnbs catalog with Bento/Grid/Showcase layout switcher, filters, near-me sorting, and instant booking.
- `/hotels` (`hotels/`): 9 curated 5-star Kenyan partner hotels with Bento/Grid/Showcase switcher, dedicated room/suite showcase pages, and instant room reservation modal.
- `/laundry` (`laundry/`): Doorstep laundry & host linen turnover marketplace with partner logos, client satisfaction galleries, and itemized pricing pages.
- `/partners` (`partners/`): Founding Host Partner Circle invitation portal (`partners.luxealiving.co.ke`).
- `/host` (`host/`): 5-step Host Partner registration & onboarding wizard.
- **Standalone Partner & Admin SaaS Workspaces (`100vw × 100vh` Full-Bleed App Shells):**
  - `/admin` (`admin/`): Super Admin Console (vetting, host dossiers, stay & laundry audits, real-data KPIs).
  - `/host/dashboard` (`host/dashboard/`): Residence / Airbnb Host Workspace (residences, nightly rates, occupancy calendar, guest stay requests, 1-click linen turnover dispatch, payouts, 2FA).
  - `/hotels/dashboard` (`hotels/dashboard/`): Hotel Front-Desk Workspace (room categories, multi-unit room inventory, front-desk reservations, corporate folios, hotel gallery, 2FA).
  - `/laundry/dashboard` (`laundry/dashboard/`): Laundry Valet Partner Workspace (pickup requests, job status progression, M-Pesa payouts, rates/logo/gallery editor, 2FA).

## Supabase Backend (`abzcabiqdkmfaijnqbkf`)
- Core Tables: `lux_profiles`, `lux_properties`, `lux_hosts`, `lux_bookings`, `lux_hotels`, `lux_hotel_rooms`, `lux_hotel_reservations`, `lux_laundry_partners`, `lux_laundry_orders`, `lux_waitlist`, `lux_host_waitlist`, `lux_reviews_complaints`.
- Storage Buckets: `lux_listings` (public residence, hotel & valet media), `lux_documents` (private signed-URL host verification documents).
- Edge Functions: `luxea-mailer` (`supabase/functions/luxea-mailer/`).
