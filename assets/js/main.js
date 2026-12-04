/**
 * LUXEA LIVING — MAIN ENTRY POINT (main.js)
 * Global utilities, toasts, announcement bar, mobile navigation
 */

window.showToast = function (message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

document.addEventListener('DOMContentLoaded', () => {
  // Announcement banner close
  const closeAnnouncement = document.getElementById('closeAnnouncement');
  const announcementBar = document.getElementById('announcementBar');
  if (closeAnnouncement && announcementBar) {
    closeAnnouncement.addEventListener('click', () => {
      announcementBar.style.display = 'none';
    });
  }

  // Update footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Close modals on backdrop click or ESC
  document.querySelectorAll('.lux-modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('active');
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.lux-modal-overlay.active').forEach(m => m.classList.remove('active'));
    }
  });

  // Automatically initialize global luxury Auth Suite & Header account controls
  import('/assets/js/modules/authModal.js?v=4.6.0')
    .then(mod => {
      if (mod && mod.initAuthSuite) mod.initAuthSuite();
    })
    .catch(err => console.warn('Auth suite load notice:', err));


  // Global Mobile Hamburger Menu & Slide-Over Drawer (phones & tablets <= 768px)
  const navContainer = document.querySelector('.lux-header .nav-container');
  const headerActions = document.querySelector('.lux-header .header-actions');
  if (navContainer && !document.getElementById('luxMobileMenuBtn')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'luxMobileMenuBtn';
    btn.className = 'lux-mobile-menu-btn';
    btn.setAttribute('aria-label', 'Open navigation menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
    if (headerActions) {
      headerActions.appendChild(btn);
    } else {
      navContainer.appendChild(btn);
    }

    const path = window.location.pathname;
    const isActive = (p) => (p === '/' ? path === '/' : path.startsWith(p));

    const backdrop = document.createElement('div');
    backdrop.className = 'lux-mobile-drawer-backdrop';
    const drawer = document.createElement('aside');
    drawer.className = 'lux-mobile-drawer';
    drawer.setAttribute('aria-label', 'Mobile Menu');
    drawer.innerHTML = `
      <div>
        <div class="lux-drawer-head">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="brand-monogram" style="width:30px;height:30px;font-size:1.1rem;">L</span>
            <strong style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#241812;">Luxea Living</strong>
          </div>
          <button type="button" class="lux-drawer-close" aria-label="Close menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <nav class="lux-drawer-links">
          <a href="/" class="lux-drawer-link ${isActive('/') ? 'active' : ''}"><span>Discover</span><span>&rarr;</span></a>
          <a href="/stays/" class="lux-drawer-link ${isActive('/stays') ? 'active' : ''}"><span>Luxury Stays</span><span>&rarr;</span></a>
          <a href="/hotels/" class="lux-drawer-link ${isActive('/hotels') ? 'active' : ''}"><span>5-Star Hotels</span><span>&rarr;</span></a>
          <a href="/laundry/" class="lux-drawer-link ${isActive('/laundry') ? 'active' : ''}"><span>Laundry &amp; Valet</span><span>&rarr;</span></a>
          <a href="/trips/" class="lux-drawer-link ${isActive('/trips') ? 'active' : ''}"><span>My Trips</span><span>&rarr;</span></a>
          <a href="/host/" class="lux-drawer-link ${isActive('/host') ? 'active' : ''}"><span>Host With Luxea</span><span>&rarr;</span></a>
          <a href="/about/" class="lux-drawer-link ${isActive('/about') ? 'active' : ''}"><span>About Us</span><span>&rarr;</span></a>
          <a href="/faqs/" class="lux-drawer-link ${isActive('/faqs') ? 'active' : ''}"><span>FAQs &amp; Policies</span><span>&rarr;</span></a>
        </nav>
      </div>
      <div class="lux-drawer-foot">
        <a href="https://wa.me/254745806488" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="justify-content:center;">WhatsApp Concierge</a>
        <span style="font-size:0.74rem;color:#756256;text-align:center;">+254 745 806 488 • Nairobi &amp; Coast</span>
      </div>
    `;
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    const toggleDrawer = (open) => {
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => toggleDrawer(true));
    backdrop.addEventListener('click', () => toggleDrawer(false));
    drawer.querySelector('.lux-drawer-close')?.addEventListener('click', () => toggleDrawer(false));
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleDrawer(false); });
  }
});

// Global Google Analytics 4 (Luxea Living — G-L2L9W3NPKW)
(function () {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') return;
  if (document.querySelector('script[src*="googletagmanager.com/gtag/js?id=G-L2L9W3NPKW"]')) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-L2L9W3NPKW';
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', 'G-L2L9W3NPKW');
})();

// Global Google Analytics 4 (Luxea Living — G-SVN9QYDSJM)
(function initLuxeaGA4() {
  if (window.location.pathname.startsWith('/admin') || window.location.pathname.includes('/dashboard')) return;
  if (window.__luxeaGA4Loaded) return;
  window.__luxeaGA4Loaded = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('js', new Date());
  gtag('config', 'G-SVN9QYDSJM');
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-SVN9QYDSJM';
  document.head.appendChild(s);
})();
