/**
 * LUXEA LIVING — STAYS DATA MODULE (staysData.js)
 * Curated luxury stays catalog — every property has a verified, same-space multi-angle gallery
 * (up to 12 photos per residence, zero duplicate photos across any stay, hotel, or valet).
 */

export const LUXEA_STAYS = [
  // 1. RUAKA & WESTLANDS
  {
    id: 'ruaka-1',
    category: 'penthouse',
    propertyType: 'penthouse',
    propertyTypeName: 'Sky Penthouse',
    locationGroup: 'ruaka',
    name: 'Nordic Skyline Terrace Penthouse',
    location: 'Ruaka, Nairobi • Northern Bypass',
    city: 'Ruaka',
    lat: -1.2062,
    lng: 36.7767,
    usdPrice: 120,
    kesPrice: 15600,
    rating: '★ 4.96 (42)',
    specs: '2 Beds • 2 Baths • 1,600 sqft',
    image: '/assets/images/stays/ruaka_nordic_1.webp',
    images: [
      '/assets/images/stays/ruaka_nordic_1.webp',
      '/assets/images/stays/ruaka_nordic_2.webp',
      '/assets/images/stays/ruaka_nordic_3.webp',
      '/assets/images/stays/ruaka_nordic_4.webp',
      '/assets/images/stays/ruaka_nordic_5.webp',
      '/assets/images/stays/ruaka_nordic_6.webp',
      '/assets/images/stays/ruaka_nordic_7.webp',
      '/assets/images/stays/ruaka_nordic_8.webp'
    ],
    description: 'A minimalist Nordic-inspired penthouse in Ruaka with seamless access to Two Rivers and Westlands. Panoramic skyline windows, walnut breakfast bar, sunlit living lounge, rooftop fitness studio, high-speed fiber WiFi, and bespoke modern furnishings.',
    amenities: ['Panoramic Skyline View', 'High-Speed Fiber', 'Smart TV 65"', 'Secure Covered Parking', 'Skyline Gym Access', '24/7 Security']
  },
  {
    id: 'ruaka-2',
    category: 'apartment',
    propertyType: 'apartment',
    propertyTypeName: 'Modern Apartment / BnB',
    locationGroup: 'ruaka',
    name: 'The Palm Haven Balcony Studio',
    location: 'Ruaka, Nairobi • Near Two Rivers Mall',
    city: 'Ruaka',
    lat: -1.2030,
    lng: 36.7745,
    usdPrice: 55,
    kesPrice: 7150,
    rating: '★ 4.92 (38)',
    specs: '1 Bed • 1 Bath • 650 sqft',
    image: '/assets/images/stays/ruaka_studio_1.webp',
    images: [
      '/assets/images/stays/ruaka_studio_1.webp',
      '/assets/images/stays/ruaka_studio_2.webp',
      '/assets/images/stays/ruaka_studio_3.webp'
    ],
    description: 'A boutique vaulted-beam sanctuary in Ruaka featuring a dark walnut lattice headboard, arched dressing mirror, woven rattan bedside pendants, high-speed WiFi, smart Netflix TV, and 24/7 security.',
    amenities: ['High-Speed WiFi', 'Smart 50" 4K TV', 'Balcony View', 'Modern Kitchenette', 'Free Parking', 'Elevator']
  },
  {
    id: 'westlands-1',
    category: 'penthouse',
    propertyType: 'penthouse',
    propertyTypeName: 'Sky Penthouse',
    locationGroup: 'westlands',
    name: 'Skyline Duplex Loft Penthouse',
    location: 'Westlands, Nairobi • City Panorama',
    city: 'Westlands',
    lat: -1.2675,
    lng: 36.8111,
    usdPrice: 480,
    kesPrice: 62400,
    rating: '★ 4.98 (38)',
    specs: '3 Beds • 3.5 Baths • 3,800 sqft',
    image: '/assets/images/stays/westlands_sky_1.webp',
    images: [
      '/assets/images/stays/westlands_sky_1.webp',
      '/assets/images/stays/westlands_sky_2.webp',
      '/assets/images/stays/westlands_sky_3.webp',
      '/assets/images/stays/westlands_sky_4.webp',
      '/assets/images/stays/westlands_sky_5.webp',
      '/assets/images/stays/westlands_sky_6.webp',
      '/assets/images/stays/westlands_sky_7.webp',
      '/assets/images/stays/westlands_sky_8.webp',
      '/assets/images/stays/westlands_sky_9.webp'
    ],
    description: 'Perched high above Westlands with dual-aspect skyline vistas. Features soaring double-height ceilings, private timber sky terrace, glass-walled dining gallery, walnut-and-marble island kitchen, emerald velvet salon, and floating marble master bath.',
    amenities: ['Private Sky Terrace', 'Ultra High-Speed Fiber', 'Panoramic City Views', 'Concierge & Chauffeur Staging', 'Biometric Access', 'Full Acoustic Glazing']
  },
  {
    id: 'westlands-2',
    category: 'hotel',
    propertyType: 'hotel',
    propertyTypeName: 'Boutique Hotel Suite',
    locationGroup: 'westlands',
    name: 'The Sarit Executive Hotel Suite',
    location: 'Westlands, Nairobi • Parklands Avenue',
    city: 'Westlands',
    lat: -1.2612,
    lng: 36.8045,
    usdPrice: 150,
    kesPrice: 19500,
    rating: '★ 4.97 (45)',
    specs: '1 Bed • 1 Bath • 1,100 sqft',
    image: '/assets/images/stays/sarit_afro_1.webp',
    images: [
      '/assets/images/stays/sarit_afro_1.webp',
      '/assets/images/stays/sarit_afro_2.webp',
      '/assets/images/stays/sarit_afro_3.webp',
      '/assets/images/stays/sarit_afro_4.webp',
      '/assets/images/stays/sarit_afro_5.webp',
      '/assets/images/stays/sarit_afro_6.webp'
    ],
    description: 'Afro-contemporary luxury boutique hotel suite celebrating modern African portraiture, woven rattan pendant lighting, private chandelier champagne dining lounge, 24/7 concierge, and complimentary artisan breakfast.',
    amenities: ['24/7 Concierge', 'Complimentary Breakfast', 'Private Dining Lounge', 'High-Speed Fiber', 'Valet Parking', 'Fitness Center']
  },

  // 2. ROYSAMBU & THIKA ROAD
  {
    id: 'roysambu-1',
    category: 'apartment',
    propertyType: 'apartment',
    propertyTypeName: 'Modern Apartment / BnB',
    locationGroup: 'roysambu',
    name: 'The Modernist Loft at Mirema',
    location: 'Roysambu, Nairobi • Near Garden City',
    city: 'Roysambu',
    lat: -1.2185,
    lng: 36.8872,
    usdPrice: 75,
    kesPrice: 9750,
    rating: '★ 4.91 (56)',
    specs: '1 Bed • 1 Bath • 850 sqft',
    image: '/assets/images/stays/mirema_modern_1.webp',
    images: [
      '/assets/images/stays/mirema_modern_1.webp',
      '/assets/images/stays/mirema_modern_2.webp',
      '/assets/images/stays/mirema_modern_3.webp',
      '/assets/images/stays/mirema_modern_4.webp',
      '/assets/images/stays/mirema_modern_5.webp',
      '/assets/images/stays/mirema_modern_6.webp',
      '/assets/images/stays/mirema_modern_7.webp'
    ],
    description: 'Sunlit modern designer loft near Garden City & TRM featuring warm oak built-ins, slate-teal bedroom accents, backlit round-mirror lounge, bright dining nook, and ultra-fast streaming WiFi.',
    amenities: ['High-Speed WiFi', 'Dedicated Workspace', 'Smart 55" OLED TV', 'Bright Dining Nook', 'Full Kitchen', 'Elevator & Security']
  },
  {
    id: 'roysambu-2',
    category: 'hotel',
    propertyType: 'hotel',
    propertyTypeName: 'Boutique Hotel Suite',
    locationGroup: 'roysambu',
    name: 'Amber Glow Studio & Executive Bar',
    location: 'Roysambu, Nairobi • Thika Road Corridor',
    city: 'Roysambu',
    lat: -1.2220,
    lng: 36.8910,
    usdPrice: 85,
    kesPrice: 11050,
    rating: '★ 4.88 (31)',
    specs: '1 Bed • 1 Bath • 920 sqft',
    image: '/assets/images/stays/roysambu_glow_1.webp',
    images: [
      '/assets/images/stays/roysambu_glow_1.webp',
      '/assets/images/stays/roysambu_glow_2.webp',
      '/assets/images/stays/roysambu_glow_3.webp',
      '/assets/images/stays/roysambu_glow_4.webp',
      '/assets/images/stays/roysambu_glow_5.webp',
      '/assets/images/stays/roysambu_glow_6.webp',
      '/assets/images/stays/roysambu_glow_7.webp'
    ],
    description: 'Warm amber-velvet executive lounge, dedicated work desk, sleek matte-black stone kitchenette bar, sculpted backlit wave bedroom wall, and acoustic glass insulation along the Thika Road corridor.',
    amenities: ['Executive Work Desk', 'Stone Kitchenette Bar', 'Fast Fiber WiFi', 'Smart Security Access', 'Free Resident Parking', 'Housekeeping']
  },

  // 3. MOMBASA & DIANI COAST
  {
    id: 'diani-1',
    category: 'villa',
    propertyType: 'villa',
    propertyTypeName: 'Luxury Villa',
    locationGroup: 'mombasa',
    name: 'The Grand Oasis Infinity Villa',
    location: 'Galu Beach, Diani • Coast Region',
    city: 'Diani Beach',
    lat: -4.3167,
    lng: 39.5833,
    usdPrice: 650,
    kesPrice: 84500,
    rating: '★ 4.98 (64)',
    specs: '4 Beds • 4.5 Baths • 5,400 sqft',
    image: '/assets/images/stays/diani_villa_living.webp',
    images: [
      '/assets/images/stays/diani_villa_living.webp',
      '/assets/images/stays/diani_oasis_pool.webp',
      '/assets/images/stays/diani_oasis_beach.webp',
      '/assets/images/stays/diani_oasis_palms.webp'
    ],
    description: 'An oceanfront Swahili sanctuary framed by swaying coconut palms and turquoise Indian Ocean waters. Features open timber-beam living pavilions, woven rattan lighting, private lagoon pool, direct white-sand beach access, and resident private chef.',
    amenities: ['Private Beach Access', 'Infinity Pool', 'Starlink 250Mbps WiFi', 'Private Chef & Butler', '24/7 Gated Security', 'Backup Solar & Generator', 'Air Conditioning']
  },
  {
    id: 'mombasa-1',
    category: 'apartment',
    propertyType: 'apartment',
    propertyTypeName: 'Modern Apartment / BnB',
    locationGroup: 'mombasa',
    name: 'Nyali Azure Beachfront Apartment',
    location: 'Nyali, Mombasa • Coral Drive',
    city: 'Mombasa',
    lat: -4.0435,
    lng: 39.6682,
    usdPrice: 190,
    kesPrice: 24700,
    rating: '★ 5.0 (29)',
    specs: '2 Beds • 2 Baths • 1,750 sqft',
    image: '/assets/images/stays/nyali_azure_1.webp',
    images: [
      '/assets/images/stays/nyali_azure_1.webp',
      '/assets/images/stays/nyali_azure_2.webp',
      '/assets/images/stays/nyali_azure_3.webp',
      '/assets/images/stays/nyali_azure_4.webp',
      '/assets/images/stays/nyali_azure_5.webp',
      '/assets/images/stays/nyali_azure_6.webp',
      '/assets/images/stays/nyali_azure_7.webp'
    ],
    description: 'Bright coastal luxury apartment in Nyali styled in calming azure-turquoise upholstery and warm natural birch timber, complete with sunlit open-plan living lounge, breakfast bar kitchen, and rapid beach access.',
    amenities: ['Direct Beach Walkway', 'Swimming Pool', 'Air Conditioning', 'High-Speed Fiber', 'Full Coastal Kitchen', 'Secure Estate']
  },

  // 4. KAREN & KITISURU
  {
    id: 'karen-1',
    category: 'townhouse',
    propertyType: 'townhouse',
    propertyTypeName: 'Townhome',
    locationGroup: 'karen',
    name: 'Botanica Courtyard Residence',
    location: 'Karen, Nairobi • Indigenous Forest',
    city: 'Karen',
    lat: -1.3194,
    lng: 36.7062,
    usdPrice: 390,
    kesPrice: 50700,
    rating: '★ 4.95 (34)',
    specs: '3 Beds • 3 Baths • 3,200 sqft',
    image: '/assets/images/stays/karen_botanica_1.webp',
    images: [
      '/assets/images/stays/karen_botanica_1.webp',
      '/assets/images/stays/karen_botanica_2.webp',
      '/assets/images/stays/karen_botanica_3.webp',
      '/assets/images/stays/karen_botanica_4.webp',
      '/assets/images/stays/karen_botanica_5.webp',
      '/assets/images/stays/karen_botanica_6.webp',
      '/assets/images/stays/karen_botanica_7.webp',
      '/assets/images/stays/karen_botanica_8.webp',
      '/assets/images/stays/karen_botanica_9.webp',
      '/assets/images/stays/karen_botanica_10.webp'
    ],
    description: 'Nestled amidst the lush gardens of Karen. An architectural timber-and-glass residence featuring a glass-walled garden veranda pavilion, private heated indoor lap pool, exposed-beam master suites, and sunlit forest-view dining.',
    amenities: ['Private Forest Garden', 'Heated Indoor Pool', 'Glass Garden Veranda', 'Chef Kitchen', 'Dedicated Workspace', 'EV Charging', 'Housekeeping']
  },
  {
    id: 'kitisuru-1',
    category: 'hotel',
    propertyType: 'hotel',
    propertyTypeName: 'Boutique Hotel Suite',
    locationGroup: 'karen',
    name: 'The Olive Garden Balcony Suite',
    location: 'Kitisuru, Nairobi • Coffee Orchards',
    city: 'Kitisuru',
    lat: -1.2425,
    lng: 36.7758,
    usdPrice: 220,
    kesPrice: 28600,
    rating: '★ 5.0 (18)',
    specs: '1 Bed • 1 Bath • 1,150 sqft',
    image: '/assets/images/stays/kitisuru_olive_1.webp',
    images: [
      '/assets/images/stays/kitisuru_olive_1.webp',
      '/assets/images/stays/kitisuru_olive_2.webp',
      '/assets/images/stays/kitisuru_olive_3.webp',
      '/assets/images/stays/kitisuru_olive_4.webp',
      '/assets/images/stays/kitisuru_olive_5.webp',
      '/assets/images/stays/kitisuru_olive_6.webp',
      '/assets/images/stays/kitisuru_olive_7.webp',
      '/assets/images/stays/kitisuru_olive_8.webp'
    ],
    description: 'A serene Kitisuru boutique sanctuary tailored for romantic escapes and executive stays. Fitted with an oatmeal tufted king suite, glass-partitioned travertine soaking bathtub, warm-oak kitchen island, and artisan coffee bar.',
    amenities: ['Deep Soaking Bathtub', 'Glass En-Suite Bath', 'Warm Oak Kitchen', 'Smart 65" OLED TV', 'Artisan Coffee Bar', 'High-Speed WiFi']
  },

  // 5. NAIVASHA & RIFT VALLEY
  {
    id: 'naivasha-1',
    category: 'villa',
    propertyType: 'villa',
    propertyTypeName: 'Luxury Villa',
    locationGroup: 'naivasha',
    name: 'Rift Valley Lakeside Safari Villa',
    location: 'Moi South Lake Road, Naivasha',
    city: 'Naivasha',
    lat: -0.7172,
    lng: 36.4310,
    usdPrice: 350,
    kesPrice: 45500,
    rating: '★ 4.97 (22)',
    specs: '3 Beds • 3 Baths • 2,900 sqft',
    image: '/assets/images/stays/naivasha_rift_1.webp',
    images: [
      '/assets/images/stays/naivasha_rift_1.webp',
      '/assets/images/stays/naivasha_rift_2.webp',
      '/assets/images/stays/naivasha_rift_3.webp',
      '/assets/images/stays/naivasha_rift_4.webp',
      '/assets/images/stays/naivasha_rift_5.webp',
      '/assets/images/stays/naivasha_rift_6.webp',
      '/assets/images/stays/naivasha_rift_7.webp',
      '/assets/images/stays/naivasha_rift_8.webp'
    ],
    description: 'A panoramic corner-glass hillside villa overlooking the Great Rift Valley escarpment near Lake Naivasha. Features floor-to-ceiling valley views from every suite, glass-railed sunset terrace, grand double-height living hall, and stone soaking bathtub.',
    amenities: ['Panoramic Rift Valley Balcony', 'Stone Soaking Tub', 'Double-Height Lounge', 'Chef on Demand', 'Nature Trails', 'Starlink WiFi']
  },

  // 6. ADDITIONAL DIVERSE STAYS (AIRBNBS, VILLAS & HOTELS)
  {
    id: 'westlands-3',
    category: 'apartment',
    propertyType: 'apartment',
    propertyTypeName: 'Modern Apartment / BnB',
    locationGroup: 'westlands',
    name: 'The Artisan Glass Loft at Rhapta',
    location: 'Rhapta Road, Westlands • Nairobi',
    city: 'Westlands',
    lat: -1.2640,
    lng: 36.7980,
    usdPrice: 95,
    kesPrice: 12350,
    rating: '★ 4.94 (48)',
    specs: '1 Bed • 1 Bath • 880 sqft',
    image: '/assets/images/stays/rhapta_glass_1.webp',
    images: [
      '/assets/images/stays/rhapta_glass_1.webp',
      '/assets/images/stays/rhapta_glass_2.webp',
      '/assets/images/stays/rhapta_glass_3.webp',
      '/assets/images/stays/rhapta_glass_4.webp',
      '/assets/images/stays/rhapta_glass_5.webp',
      '/assets/images/stays/rhapta_glass_6.webp',
      '/assets/images/stays/rhapta_glass_7.webp',
      '/assets/images/stays/rhapta_glass_8.webp'
    ],
    description: 'A curated modern Rhapta Road loft with architectural glass partitions separating the slate-and-gold bedroom from the living salon, mustard velvet dining counter, and gold-veined marble rain shower.',
    amenities: ['Architectural Glass Partition', 'High-Speed WiFi', 'Marble Rain Shower', 'Full Designer Kitchen', 'Dedicated Workspace', 'Heated Pool']
  },
  {
    id: 'mombasa-2',
    category: 'villa',
    propertyType: 'villa',
    propertyTypeName: 'Luxury Villa',
    locationGroup: 'mombasa',
    name: 'Vipingo Coral Cliff Oceanfront Villa',
    location: 'Vipingo, Kilifi / Mombasa Coast',
    city: 'Mombasa',
    lat: -3.8180,
    lng: 39.8140,
    usdPrice: 580,
    kesPrice: 75400,
    rating: '★ 4.99 (36)',
    specs: '4 Beds • 4 Baths • 4,800 sqft',
    image: '/assets/images/stays/vipingo_cliff_1.webp',
    images: [
      '/assets/images/stays/vipingo_cliff_1.webp',
      '/assets/images/stays/vipingo_cliff_2.webp',
      '/assets/images/stays/vipingo_cliff_3.webp',
      '/assets/images/stays/vipingo_cliff_4.webp',
      '/assets/images/stays/vipingo_cliff_5.webp',
      '/assets/images/stays/vipingo_cliff_6.webp',
      '/assets/images/stays/vipingo_cliff_7.webp'
    ],
    description: 'Perched above pristine coral cliffs overlooking the turquoise Indian Ocean. Features a cliffside infinity pool, open-air sea-breeze veranda, waterfront white dining pavilion, palm walkways, and resident chef.',
    amenities: ['Cliffside Infinity Pool', 'Waterfront Dining Gazebo', 'Private Beach Walkway', 'Private Chef', 'Air Conditioning', 'Starlink']
  },
  {
    id: 'karen-2',
    category: 'hotel',
    propertyType: 'hotel',
    propertyTypeName: 'Boutique Hotel Suite',
    locationGroup: 'karen',
    name: 'Hemingways Inspired Garden Pavilion',
    location: 'Mbagathi Way, Karen • Nairobi',
    city: 'Karen',
    lat: -1.3320,
    lng: 36.7150,
    usdPrice: 260,
    kesPrice: 33800,
    rating: '★ 4.98 (29)',
    specs: '1 Bed • 1 Bath • 1,200 sqft',
    image: '/assets/images/stays/karen_pavilion_1.webp',
    images: [
      '/assets/images/stays/karen_pavilion_1.webp',
      '/assets/images/stays/karen_pavilion_2.webp',
      '/assets/images/stays/karen_pavilion_3.webp',
      '/assets/images/stays/karen_pavilion_4.webp',
      '/assets/images/stays/karen_pavilion_5.webp',
      '/assets/images/stays/karen_pavilion_6.webp',
      '/assets/images/stays/karen_pavilion_7.webp'
    ],
    description: 'Classic Karen estate luxury set across manicured green lawns with a private garden swimming pool, sunlit French-door master suite, parquet drawing room, built-in Carrara marble soaking tub, and breakfast conservatory.',
    amenities: ['Private Garden Pool', 'Carrara Marble Soaking Tub', 'Breakfast Conservatory', 'Butler Service', 'Fine Dining Lounge', 'High-Speed WiFi']
  }
];

export function renderStaysGrid(containerId, category = 'all') {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';
  const filtered = category === 'all' ? LUXEA_STAYS : LUXEA_STAYS.filter(s => s.category === category);

  filtered.forEach(stay => {
    const card = document.createElement('div');
    card.className = 'stay-card';
    card.setAttribute('data-category', stay.category);
    card.setAttribute('data-id', stay.id);
    card.innerHTML = `
      <div class="stay-thumb-wrap">
        <img src="${stay.image}" alt="${stay.name}" class="stay-thumb" loading="lazy">
        <div class="thumb-top-badges">
          <span class="badge-tag badge-gold">Verified Partner</span>
          <span class="badge-tag badge-white">Exclusive</span>
        </div>
        <button class="stay-heart-btn" title="Add to wishlist" aria-label="Save">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
      <div class="stay-info">
        <div class="stay-pricing-row">
          <div class="stay-price">
            <span class="price-num" data-usd="${stay.usdPrice}" data-kes="${stay.kesPrice}">KSh ${(stay.kesPrice).toLocaleString()}</span>
            <span class="price-period">/ night</span>
          </div>
          <span class="stay-rating">${stay.rating}</span>
        </div>
        <h3 class="stay-name">${stay.name}</h3>
        <p class="stay-loc">${stay.location}</p>
        <div class="stay-features">${stay.specs}</div>
        <div class="stay-card-bottom">
          <a href="/stays/?id=${stay.id}" class="btn btn-primary btn-sm">Reserve Stay</a>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}
