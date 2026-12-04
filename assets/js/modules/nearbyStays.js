/**
 * LUXEA LIVING — LOCATION & PROPERTY TYPE DISCOVERY (nearbyStays.js)
 * Supports live dual filtering:
 * 1. By Locations: Roysambu, Ruaka, Westlands, Karen, Diani, Mombasa, Naivasha, Near You
 * 2. By Property Types: Luxury Villas, Modern Apartments & BnBs, Boutique Hotels & Suites, Sky Penthouses, Townhomes
 * 3. Geolocation: Live proximity detection & immediate banner dismissal
 */

import { LUXEA_STAYS } from './staysData.js?v=4.0.0';

// Calculate Haversine distance in km
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function initNearbyStays(containerId = 'locationSectionsContainer') {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Restore cached coordinates & permission state
  const cachedLat = localStorage.getItem('luxea_user_lat');
  const cachedLng = localStorage.getItem('luxea_user_lng');
  let userCoords = (cachedLat && cachedLng) 
    ? { latitude: parseFloat(cachedLat), longitude: parseFloat(cachedLng) } 
    : null;

  let isLocationBannerDismissed = 
    localStorage.getItem('luxea_loc_dismissed') === 'true' || 
    localStorage.getItem('luxea_location_enabled') === 'true' ||
    userCoords !== null;

  let activeTypeFilter = 'all'; // all, apartment, villa, hotel, penthouse, townhouse
  let activeLocationFilter = 'all'; // all, near_me, ruaka, westlands, roysambu, mombasa, karen, naivasha
  let nearbyRadiusKm = 15; // Expandable interactively to 40 km or all Kenya

  function filterStays(items) {
    return items.filter(stay => {
      // Type match
      let typeMatch = false;
      if (activeTypeFilter === 'all') {
        typeMatch = true;
      } else if (activeTypeFilter === 'apartment') {
        typeMatch = stay.propertyType === 'apartment' || stay.category === 'apartment';
      } else if (activeTypeFilter === 'hotel') {
        typeMatch = stay.propertyType === 'hotel' || stay.category === 'hotel' || stay.category === 'suite';
      } else if (activeTypeFilter === 'villa') {
        typeMatch = stay.propertyType === 'villa' || stay.category === 'villa';
      } else if (activeTypeFilter === 'penthouse') {
        typeMatch = stay.propertyType === 'penthouse' || stay.category === 'penthouse';
      } else if (activeTypeFilter === 'townhouse') {
        typeMatch = stay.propertyType === 'townhouse' || stay.category === 'townhouse';
      }

      // Location match
      let locMatch = false;
      if (activeLocationFilter === 'all' || activeLocationFilter === 'near_me') {
        locMatch = true;
      } else if (activeLocationFilter === 'ruaka') {
        locMatch = stay.locationGroup === 'ruaka' || stay.city.toLowerCase().includes('ruaka');
      } else if (activeLocationFilter === 'westlands') {
        locMatch = stay.locationGroup === 'westlands' || stay.city.toLowerCase().includes('westlands');
      } else if (activeLocationFilter === 'roysambu') {
        locMatch = stay.locationGroup === 'roysambu' || stay.city.toLowerCase().includes('roysambu');
      } else if (activeLocationFilter === 'mombasa') {
        locMatch = stay.locationGroup === 'mombasa' || stay.city.toLowerCase().includes('mombasa') || stay.city.toLowerCase().includes('diani');
      } else if (activeLocationFilter === 'karen') {
        locMatch = stay.locationGroup === 'karen' || stay.city.toLowerCase().includes('karen') || stay.city.toLowerCase().includes('kitisuru');
      } else if (activeLocationFilter === 'naivasha') {
        locMatch = stay.locationGroup === 'naivasha' || stay.city.toLowerCase().includes('naivasha');
      }

      return typeMatch && locMatch;
    });
  }

  function renderAllSections() {
    container.innerHTML = '';

    // 1. NEARBY SECTION (If GPS available or user explicitly picked 'near_me')
    if (userCoords || activeLocationFilter === 'near_me') {
      const allWithDist = [...LUXEA_STAYS].map(stay => {
        const dist = userCoords 
          ? calculateDistance(userCoords.latitude, userCoords.longitude, stay.lat, stay.lng)
          : 0;
        return { ...stay, distanceKm: dist };
      }).sort((a, b) => a.distanceKm - b.distanceKm);

      const filteredNearby = filterStays(allWithDist);
      if (filteredNearby.length > 0) {
        const withinRadius = filteredNearby.filter(s => s.distanceKm <= nearbyRadiusKm);
        const useRadius = userCoords && withinRadius.length >= 2;
        const itemsToShow = useRadius ? withinRadius.slice(0, 6) : filteredNearby.slice(0, 4);

        renderShelf(container, {
          id: 'nearby',
          title: userCoords
            ? (useRadius ? `Stays near you (Within ${nearbyRadiusKm} km)` : 'Stays closest to your location')
            : 'Stays near you',
          subtitle: userCoords ? 'Live GPS proximity calculation' : 'Top verified stays across Nairobi & beyond',
          link: '/stays/?near=true',
          items: itemsToShow,
          isNearbyShelf: true,
          totalNearbyAvailable: filteredNearby.length,
          canExpandRadius: Boolean(userCoords && useRadius && withinRadius.length < filteredNearby.length && nearbyRadiusKm < 50)
        });
      }
    } else if (!isLocationBannerDismissed) {
      // Permission request banner - ONLY rendered if never dismissed and never enabled
      const permBanner = document.createElement('div');
      permBanner.className = 'location-perm-banner';
      permBanner.id = 'locationPermBanner';
      permBanner.innerHTML = `
        <div class="perm-banner-left">
          <span class="perm-icon">📍</span>
          <div>
            <strong class="perm-title">Find luxury stays near you</strong>
            <p class="perm-desc">Enable location to discover boutique hotels, villas &amp; airbnbs nearest to your current spot.</p>
          </div>
        </div>
        <div class="perm-banner-actions">
          <button class="btn btn-primary btn-sm" id="enableLocationBtn">Enable Location</button>
          <button class="perm-banner-close-btn" id="dismissPermBannerBtn" aria-label="Dismiss banner" title="Dismiss">&times;</button>
        </div>
      `;
      container.appendChild(permBanner);

      const enableBtn = permBanner.querySelector('#enableLocationBtn');
      const dismissBtn = permBanner.querySelector('#dismissPermBannerBtn');

      dismissBtn?.addEventListener('click', () => {
        isLocationBannerDismissed = true;
        localStorage.setItem('luxea_loc_dismissed', 'true');
        permBanner.style.opacity = '0';
        permBanner.style.transform = 'translateY(-10px)';
        permBanner.style.transition = 'all 0.25s ease';
        setTimeout(() => permBanner.remove(), 250);
      });

      enableBtn?.addEventListener('click', () => {
        // Immediately dismiss banner UI on click
        isLocationBannerDismissed = true;
        localStorage.setItem('luxea_location_enabled', 'true');
        permBanner.style.opacity = '0';
        permBanner.style.transform = 'translateY(-10px)';
        permBanner.style.transition = 'all 0.25s ease';
        setTimeout(() => permBanner.remove(), 250);

        requestLocation();
      });
    }

    // Shelves definitions
    const shelvesConfig = [
      {
        id: 'ruaka',
        title: 'Stay in Ruaka & Westlands',
        link: '/stays/?loc=ruaka',
        items: filterStays(LUXEA_STAYS.filter(s => s.locationGroup === 'ruaka' || s.locationGroup === 'westlands'))
      },
      {
        id: 'mombasa',
        title: 'Available in Mombasa & Diani this weekend',
        link: '/stays/?loc=mombasa',
        items: filterStays(LUXEA_STAYS.filter(s => s.locationGroup === 'mombasa'))
      },
      {
        id: 'roysambu',
        title: 'Popular homes in Roysambu',
        link: '/stays/?loc=roysambu',
        items: filterStays(LUXEA_STAYS.filter(s => s.locationGroup === 'roysambu'))
      },
      {
        id: 'karen',
        title: 'Popular homes in Karen & Kitisuru',
        link: '/stays/?loc=karen',
        items: filterStays(LUXEA_STAYS.filter(s => s.locationGroup === 'karen'))
      },
      {
        id: 'naivasha',
        title: 'Safari Escapes in Naivasha & Rift Valley',
        link: '/stays/?loc=naivasha',
        items: filterStays(LUXEA_STAYS.filter(s => s.locationGroup === 'naivasha'))
      }
    ];

    let renderedAny = false;
    shelvesConfig.forEach(config => {
      // If user selected a specific location filter, only show matching shelves
      if (activeLocationFilter !== 'all' && activeLocationFilter !== 'near_me') {
        const matchesGroup = config.id === activeLocationFilter || 
                             config.items.some(i => i.locationGroup === activeLocationFilter || i.city.toLowerCase().includes(activeLocationFilter));
        if (!matchesGroup) {
          return;
        }
      }

      if (config.items.length > 0) {
        renderShelf(container, config);
        renderedAny = true;
      }
    });

    if (!renderedAny && (!userCoords || activeLocationFilter !== 'near_me')) {
      container.innerHTML += `
        <div class="empty-filter-state">
          <div style="font-size: 2rem; margin-bottom: 8px;">🏡</div>
          <p style="font-size: 1rem; font-weight: 600; color: var(--color-espresso); margin-bottom: 6px;">No stays found for this combination</p>
          <p style="font-size: 0.82rem; color: var(--color-cocoa); margin-bottom: 16px;">Try clearing filters or exploring all locations across Kenya.</p>
          <button class="btn btn-primary btn-sm" id="resetFiltersBtn">Reset All Filters</button>
        </div>
      `;
      container.querySelector('#resetFiltersBtn')?.addEventListener('click', () => {
        activeTypeFilter = 'all';
        activeLocationFilter = 'all';
        document.querySelectorAll('.location-chip').forEach(c => c.classList.remove('active'));
        document.querySelector('.location-chip[data-loc="all"]')?.classList.add('active');
        document.querySelectorAll('.type-chip').forEach(c => c.classList.remove('active'));
        document.querySelector('.type-chip[data-type="all"]')?.classList.add('active');
        renderAllSections();
      });
    }

    if (window.LuxeaCurrency && typeof window.LuxeaCurrency.refreshPrices === 'function') {
      window.LuxeaCurrency.refreshPrices();
    }
  }

  function renderShelf(parent, config) {
    const count = config.items.length;
    const isRail = count >= 5;
    const modeClass = count === 1
      ? 'shelf-mode-1'
      : count === 2
        ? 'shelf-mode-2'
        : count === 3
          ? 'shelf-mode-3'
          : count === 4
            ? 'shelf-mode-4'
            : 'shelf-mode-rail';

    const shelf = document.createElement('section');
    shelf.className = `location-shelf-section ${isRail ? 'shelf-has-rail' : ''}`;

    const header = document.createElement('div');
    header.className = 'shelf-head-row';
    header.innerHTML = `
      <div>
        <h2 class="shelf-title">${config.title}</h2>
        ${config.subtitle ? `<span class="shelf-sub">${config.subtitle}</span>` : ''}
      </div>
      <div class="shelf-head-actions">
        ${isRail ? `
          <button type="button" class="shelf-rail-nav-btn rail-prev" aria-label="Scroll left" title="Previous">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button type="button" class="shelf-rail-nav-btn rail-next" aria-label="Scroll right" title="Next">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        ` : ''}
        <a href="${config.link}" class="shelf-arrow-btn" aria-label="See all ${config.title}" title="See all">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg>
        </a>
      </div>
    `;
    shelf.appendChild(header);

    const scrollWrap = document.createElement('div');
    scrollWrap.className = `shelf-cards-scroll ${modeClass}`;
    scrollWrap.dataset.count = String(count);

    const availMap = JSON.parse(localStorage.getItem('luxea_host_avail_map') || '{}');

    // MODE 1: Single-property Full-Width Editorial Multi-Angle Showcase (Zero Dead Space!)
    if (count === 1) {
      const item = config.items[0];
      const isAvail = availMap[item.id] !== undefined ? availMap[item.id] : (item.is_available !== false);
      const gallery = (item.images && item.images.length > 0) ? item.images : [item.image];
      const thumbAngles = gallery.slice(0, 4);
      const amenities = (item.amenities || ['Verified Multi-Angle', 'Direct Concierge', 'Instant Confirmation']).slice(0, 4);

      const heroCard = document.createElement('div');
      heroCard.className = 'shelf-hero-editorial';
      heroCard.innerHTML = `
        <div class="shelf-hero-media-col">
          <a href="/stays/?id=${item.id}" class="shelf-hero-main-wrap">
            <img src="${gallery[0]}" alt="${item.name}" class="shelf-hero-main-img" loading="lazy">
            <span class="guest-favorite-badge ${isAvail ? '' : 'badge-unavailable'}">
              ${isAvail ? `✦ ${item.propertyTypeName || 'Verified Residence'} • ${gallery.length} Angles` : '🚫 Dates Blocked'}
            </span>
          </a>
          ${thumbAngles.length > 1 ? `
            <div class="shelf-hero-angles">
              ${thumbAngles.map((src, i) => `
                <button type="button" class="shelf-hero-angle-btn ${i === 0 ? 'active' : ''}" data-src="${src}" aria-label="Preview angle ${i + 1}">
                  <img src="${src}" alt="${item.name} angle ${i + 1}" loading="lazy">
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
        <div class="shelf-hero-info-col">
          <div>
            <div class="shelf-hero-eyebrow">✦ SIGNATURE ESCAPE • ${item.city}</div>
            <h3 class="shelf-hero-title">${item.name}</h3>
            <div class="shelf-hero-specs">${item.specs || `${item.propertyTypeName} • ${item.city}`} &nbsp;•&nbsp; ${item.rating}</div>
          </div>
          <p class="shelf-hero-desc">${item.description || 'Verified luxury residence with curated multi-angle photography and direct Luxea concierge support.'}</p>
          <div class="shelf-hero-amenities">
            ${amenities.map(a => `<span class="shelf-hero-amenity-pill">✓ ${a}</span>`).join('')}
          </div>
          <div class="shelf-hero-footer">
            <div>
              <div class="shelf-hero-price price-num" data-usd="${item.usdPrice}" data-kes="${item.kesPrice}">KSh ${(item.kesPrice).toLocaleString()} <small>/ night</small></div>
              ${item.distanceKm !== undefined && userCoords ? `<div class="shelf-dist-pill">📍 ${item.distanceKm.toFixed(1)} km from you</div>` : ''}
            </div>
            <div class="shelf-hero-cta-group">
              <a href="/stays/?id=${item.id}" class="btn btn-primary btn-sm">Explore &amp; Reserve &rarr;</a>
              <a href="/host/" class="btn btn-outline btn-sm">List in ${item.city}</a>
            </div>
          </div>
        </div>
      `;

      const mainImg = heroCard.querySelector('.shelf-hero-main-img');
      const angleBtns = heroCard.querySelectorAll('.shelf-hero-angle-btn');
      angleBtns.forEach(btn => {
        const activate = () => {
          if (mainImg && btn.dataset.src) mainImg.src = btn.dataset.src;
          angleBtns.forEach(b => b.classList.toggle('active', b === btn));
        };
        btn.addEventListener('mouseenter', activate);
        btn.addEventListener('click', activate);
      });

      scrollWrap.appendChild(heroCard);
      shelf.appendChild(scrollWrap);
      parent.appendChild(shelf);
      return;
    }

    config.items.forEach(item => {
      const isAvail = availMap[item.id] !== undefined ? availMap[item.id] : (item.is_available !== false);
      const gallery = (item.images && item.images.length > 0) ? item.images : [item.image];
      const hasMultiple = gallery.length > 1;

      const card = document.createElement('a');
      card.href = `/stays/?id=${item.id}`;
      card.className = `shelf-card ${isAvail ? '' : 'shelf-card-blocked'}`;
      card.innerHTML = `
        <div class="shelf-card-thumb" data-stay-id="${item.id}">
          <img src="${gallery[0]}" alt="${item.name}" loading="lazy" class="shelf-thumb-img">
          ${hasMultiple ? `
            <button class="card-carousel-arrow arrow-prev" aria-label="Previous photo" title="Previous photo">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button class="card-carousel-arrow arrow-next" aria-label="Next photo" title="Next photo">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m9 18 6-6-6-6"/></svg>
            </button>
            <div class="card-carousel-dots">
              ${gallery.map((_, i) => `<span class="carousel-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></span>`).join('')}
            </div>
          ` : ''}
          <span class="guest-favorite-badge ${isAvail ? '' : 'badge-unavailable'}">
            ${isAvail ? (item.propertyTypeName || 'Verified') : '🚫 Dates Blocked'}
          </span>
          <button class="shelf-heart-btn" aria-label="Save to wishlist" onclick="event.preventDefault(); event.stopPropagation(); this.classList.toggle('active')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>
        <div class="shelf-card-details">
          <div class="shelf-type-city">${item.propertyTypeName} • ${item.city}</div>
          <h3 class="shelf-card-name">${item.name}</h3>
          <div class="shelf-pricing-row">
            <span class="shelf-price price-num" data-usd="${item.usdPrice}" data-kes="${item.kesPrice}">KSh ${(item.kesPrice).toLocaleString()}<small> / night</small></span>
            <span class="shelf-rating">${item.rating.split(' ')[0]} ${item.rating.split(' ')[1]}</span>
          </div>
          ${item.distanceKm !== undefined && userCoords ? `<div class="shelf-dist-pill">📍 ${item.distanceKm.toFixed(1)} km from you</div>` : ''}
        </div>
      `;

      if (hasMultiple) {
        let activeIdx = 0;
        const img = card.querySelector('.shelf-thumb-img');
        const prevBtn = card.querySelector('.arrow-prev');
        const nextBtn = card.querySelector('.arrow-next');
        const dots = card.querySelectorAll('.carousel-dot');

        const updateImage = (newIdx) => {
          activeIdx = (newIdx + gallery.length) % gallery.length;
          img.src = gallery[activeIdx];
          dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === activeIdx);
          });
        };

        // Smooth hover-to-preview alternate angle of the same residence
        let hoverTimer = null;
        let userClickedCarousel = false;
        card.addEventListener('mouseenter', () => {
          if (userClickedCarousel || gallery.length < 2) return;
          hoverTimer = setTimeout(() => { updateImage(1); }, 180);
        });
        card.addEventListener('mouseleave', () => {
          clearTimeout(hoverTimer);
          if (!userClickedCarousel && activeIdx !== 0) updateImage(0);
        });

        prevBtn?.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          userClickedCarousel = true;
          updateImage(activeIdx - 1);
        });

        nextBtn?.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          userClickedCarousel = true;
          updateImage(activeIdx + 1);
        });

        dots.forEach((dot, i) => {
          dot.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            updateImage(i);
          });
        });

        // Touch swipe support
        let startX = 0;
        const thumb = card.querySelector('.shelf-card-thumb');
        thumb?.addEventListener('touchstart', (e) => {
          startX = e.changedTouches[0].screenX;
        }, { passive: true });
        thumb?.addEventListener('touchend', (e) => {
          const endX = e.changedTouches[0].screenX;
          const diff = endX - startX;
          if (Math.abs(diff) > 35) {
            if (diff < 0) updateImage(activeIdx + 1);
            else updateImage(activeIdx - 1);
          }
        }, { passive: true });
      }

      scrollWrap.appendChild(card);
    });

    // MODE 2: Fill column 3 with a 100% DYNAMIC, data-driven rotating Live Ecosystem Card (Zero hardcoded feel!)
    if (count === 2) {
      const ctxCard = document.createElement('div');
      ctxCard.className = 'shelf-context-card';

      // Compute real live metrics directly from this shelf's listings
      const avgKes = Math.round(config.items.reduce((acc, it) => acc + (Number(it.kesPrice) || 15000), 0) / count);
      const parsedRatings = config.items.map(it => parseFloat((it.rating || '4.9').replace(/[^0-9.]/g, '')) || 4.9);
      const avgRating = (parsedRatings.reduce((a, b) => a + b, 0) / count).toFixed(2);
      const totalVerifiedAngles = config.items.reduce((acc, it) => acc + ((it.images && it.images.length) || 1), 0);
      const availNow = config.items.filter(it => (availMap[it.id] !== undefined ? availMap[it.id] : it.is_available !== false)).length;
      const estMonthlyKes = Math.round(avgKes * 18); // 60% monthly occupancy estimate
      const areaName = config.isNearbyShelf ? 'Your Area' : (config.items[0]?.city || 'Kenya');

      // Pick a real matching local cross-pillar Luxea partner (Valet or 5-Star Hotel) for this exact neighborhood
      const areaKey = (config.id || areaName).toLowerCase();
      const localSpotlight = areaKey.includes('roysambu')
        ? {
            tag: 'LOCAL VALET PARTNER • ROYSAMBU',
            name: 'Safari Sparkle Express Laundromat',
            meta: 'From KSh 220/kg • ★ 4.9 • Doorstep Pickup',
            img: '/assets/images/laundry/safari_washers.webp',
            href: '/laundry/',
            cta: 'Book Roysambu Pickup →'
          }
        : areaKey.includes('mombasa') || areaKey.includes('diani')
          ? {
              tag: '5-STAR COASTAL PARTNER • DIANI',
              name: 'Swahili Beach Resort',
              meta: 'From KSh 38,000/night • ★ 4.97 • Oceanfront',
              img: '/assets/images/hotels/swahili_pool_ocean.webp',
              href: '/hotels/?hotel=hotel-swahili-beach-diani',
              cta: 'Explore Swahili Beach →'
            }
          : areaKey.includes('karen') || areaKey.includes('kitisuru')
            ? {
                tag: 'LOCAL VALET PARTNER • KAREN',
                name: 'Prestige Fabric & Villa Valet',
                meta: 'From KSh 280/kg • ★ 5.0 • White-Glove Care',
                img: '/assets/images/laundry/prestige_shelves.webp',
                href: '/laundry/',
                cta: 'Book Karen Valet →'
              }
            : {
                tag: '5-STAR PARTNER • WESTLANDS',
                name: 'JW Marriott Hotel Nairobi',
                meta: 'From KSh 34,500/night • ★ 4.98 • 3 Suite Tiers',
                img: '/assets/images/hotels/jw_marriott_day.webp',
                href: '/hotels/?hotel=hotel-jw-marriott',
                cta: 'View Hotel Suites →'
              };

      const nextRadius = nearbyRadiusKm < 40 ? 40 : 120;
      const slide1ActionHtml = (config.isNearbyShelf && config.canExpandRadius)
        ? `<button type="button" class="shelf-context-btn-primary expand-radius-btn">Expand Radius to ${nextRadius} km &rarr;</button>`
        : `<a href="${config.link}" class="shelf-context-btn-primary">Explore All ${areaName} Stays &rarr;</a>`;

      ctxCard.innerHTML = `
        <div class="shelf-ctx-top">
          <span class="shelf-ctx-live-dot">LIVE • ${areaName.toUpperCase()}</span>
          <div class="shelf-ctx-dots" role="tablist" aria-label="Switch live insight">
            <button type="button" class="shelf-ctx-dot active" data-slide="0" aria-label="Live Area Pulse"></button>
            <button type="button" class="shelf-ctx-dot" data-slide="1" aria-label="Local Partner Spotlight"></button>
            <button type="button" class="shelf-ctx-dot" data-slide="2" aria-label="Live Host Earnings"></button>
          </div>
        </div>

        <!-- Slide 0: Live Area Pulse (Real Computed Metrics) -->
        <div class="shelf-ctx-slide active" data-slide-idx="0">
          <div>
            <h3 class="shelf-context-title">${config.isNearbyShelf ? `Within ${nearbyRadiusKm} km of You` : `${areaName} Live Snapshot`}</h3>
            <p class="shelf-context-desc">Real-time metrics across verified multi-angle listings in ${areaName}.</p>
            <div class="shelf-ctx-metrics">
              <div class="shelf-ctx-metric">
                <strong>KSh ${avgKes.toLocaleString()}</strong>
                <span>Avg. nightly rate</span>
              </div>
              <div class="shelf-ctx-metric">
                <strong>★ ${avgRating}</strong>
                <span>Verified guest rating</span>
              </div>
              <div class="shelf-ctx-metric">
                <strong>${totalVerifiedAngles} Angles</strong>
                <span>Inspected room photos</span>
              </div>
              <div class="shelf-ctx-metric">
                <strong>${availNow}/${count} Open</strong>
                <span>Ready to book now</span>
              </div>
            </div>
          </div>
          <div class="shelf-context-actions">
            ${slide1ActionHtml}
          </div>
        </div>

        <!-- Slide 1: Local Cross-Pillar Partner Spotlight -->
        <div class="shelf-ctx-slide" data-slide-idx="1">
          <div>
            <div class="shelf-context-eyebrow">✦ ${localSpotlight.tag}</div>
            <h3 class="shelf-context-title">Pair Your Stay Locally</h3>
            <div class="shelf-ctx-partner-row">
              <img src="${localSpotlight.img}" alt="${localSpotlight.name}" class="shelf-ctx-partner-thumb" loading="lazy">
              <div class="shelf-ctx-partner-meta">
                <strong>${localSpotlight.name}</strong>
                <span>${localSpotlight.meta}</span>
              </div>
            </div>
          </div>
          <div class="shelf-context-actions">
            <a href="${localSpotlight.href}" class="shelf-context-btn-primary">${localSpotlight.cta}</a>
            <a href="/hotels/" class="shelf-context-btn-ghost">Compare All 9 Partner Hotels &rarr;</a>
          </div>
        </div>

        <!-- Slide 2: Live Dynamic Host Earnings Estimator -->
        <div class="shelf-ctx-slide" data-slide-idx="2">
          <div>
            <div class="shelf-context-eyebrow">✦ LIVE HOST EARNINGS • ${areaName.toUpperCase()}</div>
            <h3 class="shelf-context-title">~KSh ${estMonthlyKes.toLocaleString()} / mo</h3>
            <p class="shelf-context-desc">
              Estimated monthly payout for a verified home in ${areaName} at 60% occupancy (based on today's KSh ${avgKes.toLocaleString()}/night average) with automated M-Pesa settlements.
            </p>
          </div>
          <div class="shelf-context-actions">
            <a href="/host/" class="shelf-context-btn-primary">List Your Home (Up to 12 Photos) &rarr;</a>
          </div>
        </div>
      `;

      // Interactive dot switching + smooth auto-rotation (pauses on hover/touch)
      const slides = Array.from(ctxCard.querySelectorAll('.shelf-ctx-slide'));
      const dots = Array.from(ctxCard.querySelectorAll('.shelf-ctx-dot'));
      let curSlide = 0;
      const showSlide = (idx) => {
        curSlide = (idx + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle('active', i === curSlide));
        dots.forEach((d, i) => d.classList.toggle('active', i === curSlide));
      };
      dots.forEach((d, i) => d.addEventListener('click', () => showSlide(i)));
      let paused = false;
      ctxCard.addEventListener('mouseenter', () => { paused = true; });
      ctxCard.addEventListener('mouseleave', () => { paused = false; });
      const rotTimer = setInterval(() => {
        if (!document.body.contains(ctxCard)) { clearInterval(rotTimer); return; }
        if (!paused) showSlide(curSlide + 1);
      }, 6000);

      ctxCard.querySelector('.expand-radius-btn')?.addEventListener('click', () => {
        clearInterval(rotTimer);
        nearbyRadiusKm = nextRadius;
        renderAllSections();
      });

      scrollWrap.appendChild(ctxCard);
    }

    // Wire Airbnb-style horizontal rail arrows when 5+ cards exist
    if (isRail) {
      const prevRail = header.querySelector('.rail-prev');
      const nextRail = header.querySelector('.rail-next');
      const stepPx = () => Math.max(320, Math.round(scrollWrap.clientWidth * 0.72));
      prevRail?.addEventListener('click', () => scrollWrap.scrollBy({ left: -stepPx(), behavior: 'smooth' }));
      nextRail?.addEventListener('click', () => scrollWrap.scrollBy({ left: stepPx(), behavior: 'smooth' }));
    }

    shelf.appendChild(scrollWrap);
    parent.appendChild(shelf);
  }

  function requestLocation() {
    if (!navigator.geolocation) {
      if (window.showToast) window.showToast('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userCoords = pos.coords;
        localStorage.setItem('luxea_user_lat', pos.coords.latitude.toString());
        localStorage.setItem('luxea_user_lng', pos.coords.longitude.toString());
        localStorage.setItem('luxea_location_enabled', 'true');
        isLocationBannerDismissed = true;

        activeLocationFilter = 'near_me';
        // Highlight near me chip
        document.querySelectorAll('.location-chip').forEach(c => c.classList.remove('active'));
        document.querySelector('.location-chip[data-loc="near_me"]')?.classList.add('active');

        if (window.showToast) window.showToast('Location enabled! Showing stays closest to you.');
        renderAllSections();
      },
      (err) => {
        console.warn('Geolocation error:', err.message);
        localStorage.setItem('luxea_loc_dismissed', 'true');
        isLocationBannerDismissed = true;
        if (window.showToast) window.showToast('Showing all Kenya destinations.');
        renderAllSections();
      },
      { timeout: 8000, enableHighAccuracy: false }
    );
  }

  // Bind Location Filter Chips
  document.querySelectorAll('.location-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.location-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const loc = chip.getAttribute('data-loc');
      activeLocationFilter = loc;

      if (loc === 'near_me') {
        if (!userCoords) {
          requestLocation();
        } else {
          renderAllSections();
        }
      } else {
        renderAllSections();
      }
    });
  });

  // Bind Property Type Filter Chips
  document.querySelectorAll('.type-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.type-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeTypeFilter = chip.getAttribute('data-type');
      renderAllSections();
    });
  });

  // Check initial permission
  if (navigator.permissions && !userCoords) {
    navigator.permissions.query({ name: 'geolocation' }).then(result => {
      if (result.state === 'granted') {
        navigator.geolocation.getCurrentPosition((pos) => {
          userCoords = pos.coords;
          localStorage.setItem('luxea_user_lat', pos.coords.latitude.toString());
          localStorage.setItem('luxea_user_lng', pos.coords.longitude.toString());
          localStorage.setItem('luxea_location_enabled', 'true');
          isLocationBannerDismissed = true;
          renderAllSections();
        }, () => {
          renderAllSections();
        });
      } else {
        renderAllSections();
      }
    }).catch(() => {
      renderAllSections();
    });
  } else {
    renderAllSections();
  }

  // Supabase Realtime: Re-render landing sections when host toggles availability
  window.addEventListener('luxea:property_updated', () => {
    console.log('⚡ NearbyStays Realtime refresh triggered');
    renderAllSections();
  });
}
