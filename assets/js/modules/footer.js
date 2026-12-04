/**
 * LUXEA LIVING — SHARED MODERN FOOTER (footer.js)
 * Structured 4-column luxury footer with direct pillar links, partner workspaces,
 * concierge contacts, and trust/safety compliance bar.
 */
export function initFooter() {
  if (
    window.location.pathname.startsWith('/admin') ||
    window.location.pathname.endsWith('/dashboard') ||
    window.location.pathname.endsWith('/dashboard/')
  ) {
    return;
  }
  if (document.getElementById('luxGlobalFooter')) return;

  if (!document.getElementById('luxGlobalFooterStyles')) {
    const style = document.createElement('style');
    style.id = 'luxGlobalFooterStyles';
    style.textContent = `
      .lux-g-footer {
        background: linear-gradient(180deg, #1E140F 0%, #150E0A 100%);
        color: #EDE8E3;
        margin-top: 64px;
        padding: 48px clamp(16px, 3vw, 44px) calc(92px + env(safe-area-inset-bottom, 0px));
        border-top: 1px solid rgba(178, 135, 86, 0.28);
        font-family: var(--font-sans, 'Plus Jakarta Sans', sans-serif);
      }
      .lux-g-footer-grid {
        max-width: min(1680px, 96vw);
        margin: 0 auto;
        display: grid;
        grid-template-columns: 1.4fr 1fr 1fr 1.15fr;
        gap: 32px;
      }
      .lux-g-footer-head {
        font-size: 0.72rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: #E2C49A;
        font-weight: 800;
        margin-bottom: 12px;
      }
      .lux-g-footer-links {
        display: flex;
        flex-direction: column;
        gap: 9px;
        font-size: 0.85rem;
      }
      .lux-g-footer-links a {
        color: #D8CFC7;
        text-decoration: none;
        transition: color 0.18s ease, transform 0.18s ease;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        width: fit-content;
      }
      .lux-g-footer-links a:hover {
        color: #FFFFFF;
        transform: translateX(3px);
      }
      .lux-g-footer-trust {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 14px;
      }
      .lux-g-footer-pill {
        font-size: 0.7rem;
        font-weight: 600;
        color: #E2C49A;
        background: rgba(178, 135, 86, 0.12);
        border: 1px solid rgba(178, 135, 86, 0.26);
        padding: 4px 10px;
        border-radius: 999px;
      }
      .lux-g-footer-bottom {
        max-width: min(1680px, 96vw);
        margin: 34px auto 0;
        padding-top: 18px;
        border-top: 1px solid rgba(255, 255, 255, 0.09);
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        font-size: 0.76rem;
        color: #A89F96;
      }
      @media (max-width: 900px) {
        .lux-g-footer-grid {
          grid-template-columns: repeat(2, 1fr);
          gap: 26px;
        }
      }
      @media (max-width: 560px) {
        .lux-g-footer-grid {
          grid-template-columns: 1fr;
          gap: 24px;
        }
        .lux-g-footer {
          padding-top: 36px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  const footer = document.createElement('footer');
  footer.id = 'luxGlobalFooter';
  footer.className = 'lux-g-footer';
  footer.innerHTML = `
    <div class="lux-g-footer-grid">
      <div>
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
          <span style="width:34px; height:34px; border-radius:10px; background:#B28756; color:#1E140F; display:inline-flex; align-items:center; justify-content:center; font-family:'Cormorant Garamond',serif; font-weight:700; font-size:1.2rem;">L</span>
          <strong style="font-family:'Cormorant Garamond',serif; font-size:1.45rem; color:#FFFFFF;">Luxea Living</strong>
        </div>
        <p style="font-size:0.84rem; color:#C5BCB3; line-height:1.58; margin:0; max-width:340px;">
          Kenya's verified luxury hospitality ecosystem — curated residences, 5-star partner hotels, and doorstep laundry &amp; linen valet care.
        </p>
        <div class="lux-g-footer-trust">
          <span class="lux-g-footer-pill">✓ Multi-Angle Verified</span>
          <span class="lux-g-footer-pill">✓ M-Pesa &amp; Bank Safe</span>
        </div>
      </div>

      <div>
        <div class="lux-g-footer-head">Explore</div>
        <div class="lux-g-footer-links">
          <a href="/stays/">Stays &amp; Residences</a>
          <a href="/hotels/">5-Star Partner Hotels</a>
          <a href="/laundry/">Laundry &amp; Valet Care</a>
          <a href="/trips/">My Trips &amp; Bookings</a>
        </div>
      </div>

      <div>
        <div class="lux-g-footer-head">Partner With Us</div>
        <div class="lux-g-footer-links">
          <a href="/host/">List a Residence (Up to 12 Photos)</a>
          <a href="/host/dashboard/">Host Workspace</a>
          <a href="/hotels/dashboard/">Hotel Front-Desk Workspace</a>
          <a href="/laundry/dashboard/">Laundry Valet Workspace</a>
          <a href="/partners/">Founding Host Circle</a>
        </div>
      </div>

      <div>
        <div class="lux-g-footer-head">Trust, Safety &amp; Concierge</div>
        <div class="lux-g-footer-links">
          <a href="/about/#how-it-works">How Luxea Works</a>
          <a href="/about/#safety">Safety &amp; Verification Standards</a>
          <a href="/faqs/">FAQs &amp; Policies</a>
          <a href="https://wa.me/254745806488" target="_blank" rel="noopener noreferrer">WhatsApp: +254 745 806 488</a>
          <a href="mailto:concierge@luxealiving.co.ke">concierge@luxealiving.co.ke</a>
        </div>
      </div>
    </div>

    <div class="lux-g-footer-bottom">
      <span>© ${new Date().getFullYear()} Luxea Living Kenya. All rights reserved.</span>
      <span>Nairobi · Diani · Mombasa · Naivasha · Nanyuki</span>
    </div>
  `;

  document.body.appendChild(footer);
}
