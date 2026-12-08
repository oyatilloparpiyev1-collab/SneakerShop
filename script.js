/* SneakerShop — 180+ Krasovka Katalogi, Filter, Carousel, Savatcha, Auth & Theme (script.js) */
const STORAGE_KEYS = {
  CART: "sneakershop_cart_v1",
  THEME: "sneakershop_theme_v1",
  USERS: "sneakershop_users_v1",
  CURRENT_USER: "sneakershop_current_user_v1"
};

const BRANDS_LIST = [
  "Nike", "Adidas", "Puma", "New Balance", "Reebok", "Converse",
  "Vans", "Jordan", "ASICS", "Skechers", "Fila", "Under Armour",
  "Salomon", "Mizuno", "Hoka", "On Running", "Yeezy", "Balenciaga",
  "Gucci", "Louis Vuitton", "Alexander McQueen", "Lacoste", "Timberland", "Saucony"
];

const SNEAKER_TYPES = [
  "Barchasi", "Sport", "Running", "Basketball",
  "Lifestyle", "Casual", "Training", "Football", "Streetwear"
];

const COLOR_MAP = {
  "Qora": "#14161a",
  "Oq": "#f8fafc",
  "Qizil": "#ef4444",
  "Ko‘k": "#2563eb",
  "Kulrang": "#6b7280",
  "Yashil": "#10b981",
  "Bej": "#d6c3a5",
  "Sariq": "#eab308"
};

const ALL_COLORS = Object.keys(COLOR_MAP);
const ALL_SIZES = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];

const SNEAKER_IMAGES = [
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1560769629-975ec13e6d6d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80"
];

const FALLBACK_SNEAKER_SVG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#181d28"/>
          <stop offset="100%" stop-color="#0d1017"/>
        </linearGradient>
        <linearGradient id="shoe" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ff4d1a"/>
          <stop offset="100%" stop-color="#ff8a00"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#bg)"/>
      <path d="M150 390 L650 390 L650 430 L150 430 Z" fill="#ffffff" opacity="0.92"/>
      <path d="M180 390 L260 240 L370 285 L470 215 L635 340 L635 390 Z" fill="url(#shoe)"/>
      <text x="400" y="135" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="36" font-weight="bold">SneakerShop Original</text>
      <text x="400" y="505" text-anchor="middle" fill="#9aa4b8" font-family="Arial, sans-serif" font-size="22">Rasm vaqtincha mavjud emas — Premium Katalog</text>
    </svg>
  `);

const MODEL_TEMPLATES = {
  "Nike": ["Air Max 90", "Air Force 1 '07", "Dunk Low Retro", "Pegasus 41", "Vomero 5", "Metcon 9", "Vaporfly Next% 3", "Blazer Mid '77"],
  "Adidas": ["Samba OG", "Gazelle Indoor", "Ultraboost Light", "Stan Smith", "Forum Low", "Adizero Adios Pro", "Campus 00s", "Predator League"],
  "Puma": ["Speedcat OG", "Palermo Moda", "Velocity Nitro 3", "Suede Classic XXI", "MB.03", "Deviate Nitro 2", "Clyde Core", "Future Match"],
  "New Balance": ["550 White", "990v6 Made in USA", "2002R Protection", "530 Silver", "1906R", "Fresh Foam X 1080", "327 Retro", "9060"],
  "Reebok": ["Club C 85", "Classic Leather", "Nano X4", "Zig Kinetica 2.5", "Answer IV", "Floatride Energy 5"],
  "Converse": ["Chuck 70 Hi", "Run Star Hike", "Chuck Taylor All Star", "One Star Pro", "Weapon CX"],
  "Vans": ["Old Skool", "Sk8-Hi", "Knu Skool", "Authentic 44 DX", "Slip-On Checkerboard"],
  "Jordan": ["Air Jordan 1 High OG", "Air Jordan 4 Retro", "Air Jordan 3 White Cement", "Air Jordan 11 Concord", "Air Jordan 1 Low", "Zion 3"],
  "ASICS": ["Gel-Kayano 14", "Gel-Nimbus 26", "GT-2160", "Gel-Lyte III", "Novablast 4"],
  "Skechers": ["Go Walk 7", "D'Lites Fresh Start", "Max Cushioning Endeavour", "Slip-ins Uno"],
  "Fila": ["Disruptor II", "Ray Tracer", "Grant Hill 2", "Memory Workshift"],
  "Under Armour": ["Curry Flow 11", "HOVR Phantom 3", "Charged Assert 10", "Project Rock 6"],
  "Salomon": ["XT-6 Advanced", "XT-4 OG", "ACS Pro", "Speedcross 6"],
  "Mizuno": ["Wave Rider 28", "Wave Prophecy LS", "Morelia Neo IV", "Contender"],
  "Hoka": ["Clifton 9", "Bondi 8", "Speedgoat 5", "Mach X"],
  "On Running": ["Cloudmonster 2", "Cloudtilt", "Cloudrunner 2", "The Roger Advantage"],
  "Yeezy": ["Boost 350 V2", "Foam RNNR", "Slide Onyx", "Boost 700 Wave Runner"],
  "Balenciaga": ["Triple S", "Track Sneaker", "Runner Sneaker", "3XL Sneaker"],
  "Gucci": ["Ace Leather", "Screener GG", "Re-Web Sneaker", "Rhyton"],
  "Louis Vuitton": ["LV Trainer", "Skate Sneaker", "LV Archlight 2.0", "Charlie"],
  "Alexander McQueen": ["Oversized Sneaker", "Sprint Runner", "Court Sneaker"],
  "Lacoste": ["L003 Neo Shot", "Carnaby Pro", "T-Clip", "Court-Drive"],
  "Timberland": ["Motion Access Low", "GreenStride Motion 6", "Euro Sprint Hiker"],
  "Saucony": ["Endorphin Speed 4", "Jazz Original", "ProGrid Omni 9", "Ride 17"]
};

const FEATURED_CAROUSEL_MODELS = [
  {
    id: 1,
    brand: "Jordan",
    name: "Air Jordan 1 High OG Chicago",
    desc: "Basketbol tarixidagi eng mashhur siluet: yuqori sifatli charm, Air-Sole amortizatsiya va ko‘cha uslubining mukammal uyg‘unligi.",
    price: 189,
    oldPrice: 235,
    discount: 20,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 9,
    brand: "Adidas",
    name: "Adidas Samba OG Core Black",
    desc: "Zamonaviy streetwear trendining markazidagi klassik model. Yumshoq rezina taglik va tabiiy charm bilan har kungi qulaylik.",
    price: 118,
    oldPrice: 140,
    discount: 16,
    img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 25,
    brand: "New Balance",
    name: "New Balance 550 White Grey",
    desc: "80-yillar kollej basketbol estetikasidan ilhomlangan krasovka. Kundalik kiyimlar bilan oson uyg‘unlashadigan minimalist dizayn.",
    price: 134,
    oldPrice: 160,
    discount: 16,
    img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 2,
    brand: "Nike",
    name: "Nike Air Max 90 Futura",
    desc: "Ko‘rinadigan Max Air yostig‘i, nafas oluvchi to‘r va dinamik chiziqlar yugurish hamda faol kunlar uchun yuqori qulaylik beradi.",
    price: 145,
    oldPrice: 180,
    discount: 19,
    img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1000&q=85"
  }
];

function generateSneakersCatalog(totalCount = 180) {
  const list = [];
  const genders = ["Erkaklar", "Ayollar", "Bolalar", "Unisex"];
  const realTypes = SNEAKER_TYPES.filter((t) => t !== "Barchasi");

  for (let i = 1; i <= totalCount; i++) {
    const brand = BRANDS_LIST[(i - 1) % BRANDS_LIST.length];
    const models = MODEL_TEMPLATES[brand] || ["Pro Runner", "Street Classic", "Court Edition"];
    const baseModel = models[Math.floor((i - 1) / BRANDS_LIST.length) % models.length];
    const editionNum = i > BRANDS_LIST.length * models.length ? ` v${Math.ceil(i / 48)}` : "";
    const name = `${brand} ${baseModel}${editionNum}`;

    const type = realTypes[(i * 3) % realTypes.length];
    const gender = genders[(i * 5) % genders.length];

    const isLuxury = ["Balenciaga", "Gucci", "Louis Vuitton", "Alexander McQueen", "Yeezy"].includes(brand);
    const basePrice = isLuxury ? 360 + ((i * 29) % 270) : 78 + ((i * 17) % 165);

    const hasDiscount = i % 2 === 0 || i % 3 === 0;
    const discount = hasDiscount ? [10, 15, 18, 20, 25, 30][(i * 7) % 6] : 0;
    const finalPrice = discount > 0 ? Math.round(basePrice * (1 - discount / 100)) : basePrice;

    const c1 = ALL_COLORS[i % ALL_COLORS.length];
    const c2 = ALL_COLORS[(i + 2) % ALL_COLORS.length];
    const c3 = ALL_COLORS[(i + 5) % ALL_COLORS.length];
    const colors = Array.from(new Set([c1, c2, c3]));

    const startIdx = (i * 2) % (ALL_SIZES.length - 4);
    const sizes = ALL_SIZES.slice(startIdx, startIdx + 5);

    const rating = Number((4.3 + ((i * 13) % 7) * 0.1).toFixed(1));
    const reviewsCount = 24 + ((i * 19) % 280);
    const popularityScore = Math.round(rating * 100 + reviewsCount - (i % 35));

    const img = SNEAKER_IMAGES[(i - 1) % SNEAKER_IMAGES.length];

    const description =
      `${name} — ${type.toLowerCase()} va kundalik faollik uchun yaratilgan original krasovka (${gender} kategoriyasi). ` +
      `Yengil amortizatsiya, mustahkam taglik va havo o‘tkazuvchi ichki qism uzoq yurishda ham qulaylik ta’minlaydi.`;

    list.push({
      id: i, name, brand, type, gender,
      price: finalPrice, oldPrice: discount > 0 ? basePrice : null,
      discount, sizes, colors, rating, reviewsCount, popularityScore, img, description
    });
  }
  return list;
}

const SNEAKERS_DATA = generateSneakersCatalog(180);

const state = {
  products: SNEAKERS_DATA,
  filteredProducts: [...SNEAKERS_DATA],
  currentPage: 1,
  perPage: 16,
  filters: {
    search: "", brand: "all", type: "Barchasi", gender: "all",
    size: "all", color: "all", maxPrice: 650,
    saleOnly: false, popularOnly: false, sort: "popular"
  },
  cart: loadCartFromStorage(),
  carouselIndex: 0,
  carouselTimer: null
};

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveCartToStorage() {
  try { localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart)); }
  catch (e) { console.warn("LocalStorage saqlashda xatolik:", e); }
}

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const iconMap = { success: "fa-circle-check", error: "fa-circle-exclamation", info: "fa-circle-info" };
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${iconMap[type] || iconMap.success}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(12px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 3000);
}

function formatPrice(amount) { return `$${Number(amount).toFixed(2)}`; }

function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  applyTheme(savedTheme, false);
  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "light" ? "dark" : "light", true);
  });
}

function applyTheme(theme, notify = true) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  const icon = document.getElementById("themeIcon");
  if (icon) icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  if (notify) showToast(theme === "dark" ? "Tun rejimi yoqildi" : "Kun rejimi yoqildi", "info");
}

function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  const navSearchBtn = document.getElementById("navSearchBtn");

  window.addEventListener("scroll", () => navbar?.classList.toggle("scrolled", window.scrollY > 18));

  hamburger?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("mobile-open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu?.classList.remove("mobile-open");
      hamburger?.classList.remove("open");
      hamburger?.setAttribute("aria-expanded", "false");
      document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      const navType = link.dataset.nav;
      if (navType === "all") resetFilters({ scrollToCatalog: false });
      else if (navType === "gender") {
        resetFilters({ scrollToCatalog: false });
        state.filters.gender = link.dataset.gender;
        syncFilterControls();
        applyFiltersAndRender();
      } else if (navType === "sale") {
        resetFilters({ scrollToCatalog: false });
        state.filters.saleOnly = true;
        syncFilterControls();
        applyFiltersAndRender();
      }
    });
  });

  navSearchBtn?.addEventListener("click", () => {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("searchInput")?.focus(), 450);
  });
}

function initHero() {
  const countEl = document.getElementById("heroProductCount");
  if (countEl) countEl.textContent = `${state.products.length}+`;

  document.getElementById("heroQuickAddBtn")?.addEventListener("click", () => addToCart(1, 42, "Qizil", 1));

  document.querySelectorAll("[data-quick-brand]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const brand = chip.dataset.quickBrand;
      state.filters.brand = brand;
      syncFilterControls();
      applyFiltersAndRender();
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
      showToast(`${brand} krasovkalari filtrlandi`, "info");
    });
  });
}

function initCarousel() {
  const track = document.getElementById("carouselTrack");
  const dotsWrap = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("carouselPrevBtn");
  const nextBtn = document.getElementById("carouselNextBtn");
  const wrapper = document.getElementById("heroCarousel");
  if (!track || !dotsWrap) return;

  track.innerHTML = FEATURED_CAROUSEL_MODELS.map(
    (item) => `
      <div class="carousel-slide">
        <div class="carousel-slide-content">
          <span class="slide-brand-pill"><i class="fa-solid fa-bolt"></i> ${item.brand}</span>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
          <div class="slide-price-row">
            <span class="slide-price">${formatPrice(item.price)}</span>
            <span class="slide-old-price">${formatPrice(item.oldPrice)}</span>
            <span class="slide-disc-badge">-${item.discount}% chegirma</span>
          </div>
          <div class="slide-actions">
            <button type="button" class="btn btn-primary" onclick="addToCart(${item.id}, 42, 'Oq', 1)">
              <i class="fa-solid fa-bag-shopping"></i> Savatchaga qo‘shish
            </button>
            <button type="button" class="btn btn-outline" onclick="openProductDetail(${item.id})">
              <i class="fa-regular fa-eye"></i> Batafsil ko‘rish
            </button>
          </div>
        </div>
        <div class="carousel-slide-visual">
          <img src="${item.img}" alt="${item.name}" onerror="this.onerror=null;this.src=FALLBACK_SNEAKER_SVG;" />
        </div>
      </div>
    `
  ).join("");

  dotsWrap.innerHTML = FEATURED_CAROUSEL_MODELS.map(
    (_, idx) => `<button type="button" class="carousel-dot ${idx === 0 ? "active" : ""}" aria-label="${idx + 1}-slayd"></button>`
  ).join("");

  const dots = Array.from(dotsWrap.querySelectorAll(".carousel-dot"));

  function goToSlide(index) {
    const total = FEATURED_CAROUSEL_MODELS.length;
    state.carouselIndex = ((index % total) + total) % total;
    track.style.transform = `translateX(-${state.carouselIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === state.carouselIndex));
  }

  function startAutoPlay() {
    stopAutoPlay();
    state.carouselTimer = setInterval(() => goToSlide(state.carouselIndex + 1), 4500);
  }

  function stopAutoPlay() {
    if (state.carouselTimer) { clearInterval(state.carouselTimer); state.carouselTimer = null; }
  }

  prevBtn?.addEventListener("click", () => { goToSlide(state.carouselIndex - 1); startAutoPlay(); });
  nextBtn?.addEventListener("click", () => { goToSlide(state.carouselIndex + 1); startAutoPlay(); });
  dots.forEach((dot, idx) => dot.addEventListener("click", () => { goToSlide(idx); startAutoPlay(); }));
  wrapper?.addEventListener("mouseenter", stopAutoPlay);
  wrapper?.addEventListener("mouseleave", startAutoPlay);
  wrapper?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { goToSlide(state.carouselIndex - 1); startAutoPlay(); }
    else if (e.key === "ArrowRight") { goToSlide(state.carouselIndex + 1); startAutoPlay(); }
  });

  startAutoPlay();
}

function renderBrandsGrid() {
  const grid = document.getElementById("brandsGrid");
  const select = document.getElementById("brandFilter");
  if (!grid) return;

  grid.innerHTML = BRANDS_LIST.map((brand) => {
    const count = state.products.filter((p) => p.brand === brand).length;
    const isActive = state.filters.brand === brand;
    const initials = brand.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    return `
      <button type="button" class="brand-card ${isActive ? "active" : ""}" data-brand-card="${brand}">
        <span class="brand-card-icon">${initials}</span>
        <span class="brand-card-name">${brand}</span>
        <span class="brand-card-count">${count} ta model</span>
      </button>
    `;
  }).join("");

  if (select && select.options.length <= 1) {
    BRANDS_LIST.forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b; opt.textContent = b;
      select.appendChild(opt);
    });
  }

  grid.querySelectorAll("[data-brand-card]").forEach((card) => {
    card.addEventListener("click", () => {
      const chosen = card.dataset.brandCard;
      state.filters.brand = state.filters.brand === chosen ? "all" : chosen;
      syncFilterControls();
      applyFiltersAndRender();
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("resetBrandFromSectionBtn")?.addEventListener("click", () => {
    state.filters.brand = "all";
    syncFilterControls();
    applyFiltersAndRender();
    showToast("Barcha brendlar ko‘rsatilmoqda", "info");
  });
}

function renderTypePills() {
  const bar = document.getElementById("typePillsBar");
  if (!bar) return;
  bar.innerHTML = SNEAKER_TYPES.map(
    (type) => `<button type="button" class="type-pill ${state.filters.type === type ? "active" : ""}" data-type-pill="${type}">${type}</button>`
  ).join("");

  bar.querySelectorAll("[data-type-pill]").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.filters.type = pill.dataset.typePill;
      renderTypePills();
      applyFiltersAndRender();
    });
  });
}

function initFilters() {
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const brandFilter = document.getElementById("brandFilter");
  const genderFilter = document.getElementById("genderFilter");
  const sizeFilter = document.getElementById("sizeFilter");
  const colorFilter = document.getElementById("colorFilter");
  const maxPriceRange = document.getElementById("maxPriceRange");
  const maxPriceLabel = document.getElementById("maxPriceLabel");
  const saleOnlyCheckbox = document.getElementById("saleOnlyCheckbox");
  const popularOnlyCheckbox = document.getElementById("popularOnlyCheckbox");
  const sortSelect = document.getElementById("sortSelect");

  searchInput?.addEventListener("input", (e) => { state.filters.search = e.target.value.trim().toLowerCase(); applyFiltersAndRender(); });
  clearSearchBtn?.addEventListener("click", () => { state.filters.search = ""; if (searchInput) searchInput.value = ""; applyFiltersAndRender(); });
  brandFilter?.addEventListener("change", (e) => { state.filters.brand = e.target.value; renderBrandsGrid(); applyFiltersAndRender(); });
  genderFilter?.addEventListener("change", (e) => { state.filters.gender = e.target.value; applyFiltersAndRender(); });
  sizeFilter?.addEventListener("change", (e) => { state.filters.size = e.target.value; applyFiltersAndRender(); });
  colorFilter?.addEventListener("change", (e) => { state.filters.color = e.target.value; applyFiltersAndRender(); });
  maxPriceRange?.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    state.filters.maxPrice = val;
    if (maxPriceLabel) maxPriceLabel.textContent = `$${val}`;
    applyFiltersAndRender();
  });
  saleOnlyCheckbox?.addEventListener("change", (e) => { state.filters.saleOnly = e.target.checked; applyFiltersAndRender(); });
  popularOnlyCheckbox?.addEventListener("change", (e) => { state.filters.popularOnly = e.target.checked; applyFiltersAndRender(); });
  sortSelect?.addEventListener("change", (e) => { state.filters.sort = e.target.value; applyFiltersAndRender(); });

  document.getElementById("clearAllFiltersBtn")?.addEventListener("click", () => { resetFilters({ scrollToCatalog: false }); showToast("Barcha filterlar tozalandi", "info"); });
  document.getElementById("emptyResetBtn")?.addEventListener("click", () => { resetFilters({ scrollToCatalog: false }); showToast("Katalog to‘liq tiklandi", "info"); });
}

function syncFilterControls() {
  const f = state.filters;
  const searchInput = document.getElementById("searchInput");
  const brandFilter = document.getElementById("brandFilter");
  const genderFilter = document.getElementById("genderFilter");
  const sizeFilter = document.getElementById("sizeFilter");
  const colorFilter = document.getElementById("colorFilter");
  const maxPriceRange = document.getElementById("maxPriceRange");
  const maxPriceLabel = document.getElementById("maxPriceLabel");
  const saleOnlyCheckbox = document.getElementById("saleOnlyCheckbox");
  const popularOnlyCheckbox = document.getElementById("popularOnlyCheckbox");
  const sortSelect = document.getElementById("sortSelect");

  if (searchInput) searchInput.value = f.search;
  if (brandFilter) brandFilter.value = f.brand;
  if (genderFilter) genderFilter.value = f.gender;
  if (sizeFilter) sizeFilter.value = f.size;
  if (colorFilter) colorFilter.value = f.color;
  if (maxPriceRange) maxPriceRange.value = String(f.maxPrice);
  if (maxPriceLabel) maxPriceLabel.textContent = `$${f.maxPrice}`;
  if (saleOnlyCheckbox) saleOnlyCheckbox.checked = f.saleOnly;
  if (popularOnlyCheckbox) popularOnlyCheckbox.checked = f.popularOnly;
  if (sortSelect) sortSelect.value = f.sort;

  renderTypePills();
  renderBrandsGrid();
}

function resetFilters({ scrollToCatalog = false } = {}) {
  state.filters = {
    search: "", brand: "all", type: "Barchasi", gender: "all",
    size: "all", color: "all", maxPrice: 650,
    saleOnly: false, popularOnly: false, sort: "popular"
  };
  syncFilterControls();
  applyFiltersAndRender();
  if (scrollToCatalog) document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
}

function applyFiltersAndRender() {
  const f = state.filters;
  let result = state.products.filter((item) => {
    if (f.search) {
      const hay = `${item.name} ${item.brand} ${item.type} ${item.gender} ${item.description}`.toLowerCase();
      if (!hay.includes(f.search)) return false;
    }
    if (f.brand !== "all" && item.brand !== f.brand) return false;
    if (f.type !== "Barchasi" && item.type !== f.type) return false;
    if (f.gender !== "all" && item.gender !== f.gender) return false;
    if (f.size !== "all" && !item.sizes.includes(Number(f.size))) return false;
    if (f.color !== "all" && !item.colors.includes(f.color)) return false;
    if (item.price > f.maxPrice) return false;
    if (f.saleOnly && item.discount <= 0) return false;
    if (f.popularOnly && item.rating < 4.6) return false;
    return true;
  });

  switch (f.sort) {
    case "price-asc": result.sort((a, b) => a.price - b.price); break;
    case "price-desc": result.sort((a, b) => b.price - a.price); break;
    case "discount-desc": result.sort((a, b) => b.discount - a.discount); break;
    case "rating-desc": result.sort((a, b) => b.rating - a.rating); break;
    default: result.sort((a, b) => b.popularityScore - a.popularityScore); break;
  }

  state.filteredProducts = result;
  state.currentPage = 1;
  renderProductsPage();
}

function renderProductsPage() {
  const grid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyState");
  const counterEl = document.getElementById("resultCountText");
  const paginationBar = document.getElementById("paginationBar");
  if (!grid) return;

  const total = state.filteredProducts.length;
  if (counterEl) counterEl.textContent = `${total} ta krasovka topildi`;

  if (total === 0) {
    grid.innerHTML = "";
    emptyState?.classList.remove("hidden");
    if (paginationBar) paginationBar.innerHTML = "";
    return;
  }

  emptyState?.classList.add("hidden");
  const totalPages = Math.ceil(total / state.perPage);
  if (state.currentPage > totalPages) state.currentPage = totalPages;

  const startIdx = (state.currentPage - 1) * state.perPage;
  const pageItems = state.filteredProducts.slice(startIdx, startIdx + state.perPage);

  grid.innerHTML = pageItems.map((p) => {
    const colorDots = p.colors.map((c) => `<span class="color-swatch-dot" title="${c}" style="background:${COLOR_MAP[c] || "#888"}"></span>`).join("");
    return `
      <article class="product-card">
        <div class="product-img-wrap" onclick="openProductDetail(${p.id})">
          <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src=FALLBACK_SNEAKER_SVG;" />
          <div class="card-badges-top">
            ${p.discount > 0 ? `<span class="badge-discount">-${p.discount}%</span>` : `<span></span>`}
            <span class="badge-type">${p.type}</span>
          </div>
        </div>
        <div class="product-body">
          <div class="product-brand-row">
            <span class="product-brand">${p.brand}</span>
            <span class="product-rating"><i class="fa-solid fa-star"></i> ${p.rating} <span>(${p.reviewsCount})</span></span>
          </div>
          <h3 class="product-title" onclick="openProductDetail(${p.id})" title="${p.name}">${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <div class="product-meta-info">
            <span>EU: ${p.sizes[0]}–${p.sizes[p.sizes.length - 1]} • ${p.gender}</span>
            <span class="product-colors-dots">${colorDots}</span>
          </div>
          <div class="product-footer">
            <div class="price-box">
              <span class="current-price">${formatPrice(p.price)}</span>
              ${p.oldPrice ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ""}
            </div>
            <div class="card-actions-row">
              <button type="button" class="btn btn-ghost btn-sm" onclick="openProductDetail(${p.id})" title="Batafsil ko‘rish"><i class="fa-regular fa-eye"></i></button>
              <button type="button" class="btn btn-primary btn-sm" onclick="addToCart(${p.id}, ${p.sizes[0]}, '${p.colors[0]}', 1)"><i class="fa-solid fa-plus"></i> Savatchaga</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const bar = document.getElementById("paginationBar");
  if (!bar) return;
  if (totalPages <= 1) { bar.innerHTML = ""; return; }

  let html = `<button type="button" class="page-btn" ${state.currentPage === 1 ? "disabled" : ""} onclick="changePage(${state.currentPage - 1})"><i class="fa-solid fa-chevron-left"></i></button>`;
  for (let p = 1; p <= totalPages; p++) {
    html += `<button type="button" class="page-btn ${p === state.currentPage ? "active" : ""}" onclick="changePage(${p})">${p}</button>`;
  }
  html += `<button type="button" class="page-btn" ${state.currentPage === totalPages ? "disabled" : ""} onclick="changePage(${state.currentPage + 1})"><i class="fa-solid fa-chevron-right"></i></button>`;
  bar.innerHTML = html;
}

function changePage(pageNum) {
  state.currentPage = pageNum;
  renderProductsPage();
  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
}

function openProductDetail(productId) {
  const product = state.products.find((p) => p.id === Number(productId));
  if (!product) return;
  let selectedSize = product.sizes[0] || 42;
  let selectedColor = product.colors[0] || "Oq";
  let selectedQty = 1;

  const overlay = document.getElementById("productModalOverlay");
  const content = document.getElementById("productDetailContent");

  function drawDetail() {
    content.innerHTML = `
      <div class="detail-img-box">
        <img src="${product.img}" alt="${product.name}" onerror="this.onerror=null;this.src=FALLBACK_SNEAKER_SVG;" />
      </div>
      <div>
        <span class="detail-brand-tag">${product.brand} • ${product.type} • ${product.gender}</span>
        <h3 class="detail-title" id="detailTitle">${product.name}</h3>
        <div class="detail-rating-price">
          <div>
            <span class="detail-price-now">${formatPrice(product.price)}</span>
            ${product.oldPrice ? `<span class="detail-price-old">${formatPrice(product.oldPrice)}</span>` : ""}
            ${product.discount > 0 ? `<span class="badge-discount" style="margin-left:8px;">-${product.discount}%</span>` : ""}
          </div>
          <span class="product-rating" style="font-size:0.9rem;"><i class="fa-solid fa-star"></i> ${product.rating} <span>(${product.reviewsCount} sharh)</span></span>
        </div>
        <p class="detail-desc">${product.description}</p>
        <div class="detail-option-group">
          <span class="detail-option-label">O‘lcham tanlang (EU): <strong>${selectedSize}</strong></span>
          <div class="size-chips">
            ${product.sizes.map((sz) => `<button type="button" class="size-chip ${sz === selectedSize ? "active" : ""}" data-sz="${sz}">${sz}</button>`).join("")}
          </div>
        </div>
        <div class="detail-option-group">
          <span class="detail-option-label">Rang tanlang: <strong>${selectedColor}</strong></span>
          <div class="color-chips">
            ${product.colors.map((col) => `
              <button type="button" class="color-chip ${col === selectedColor ? "active" : ""}" data-col="${col}">
                <span class="color-swatch-dot" style="background:${COLOR_MAP[col] || "#888"}"></span><span>${col}</span>
              </button>
            `).join("")}
          </div>
        </div>
        <div class="detail-qty-add">
          <div class="qty-stepper">
            <button type="button" id="detailQtyMinus"><i class="fa-solid fa-minus"></i></button>
            <span id="detailQtyVal">${selectedQty}</span>
            <button type="button" id="detailQtyPlus"><i class="fa-solid fa-plus"></i></button>
          </div>
          <button type="button" class="btn btn-primary btn-block" id="detailAddToCartBtn">
            <i class="fa-solid fa-bag-shopping"></i> Savatchaga qo‘shish — ${formatPrice(product.price * selectedQty)}
          </button>
        </div>
      </div>
    `;

    content.querySelectorAll("[data-sz]").forEach((btn) => btn.addEventListener("click", () => { selectedSize = Number(btn.dataset.sz); drawDetail(); }));
    content.querySelectorAll("[data-col]").forEach((btn) => btn.addEventListener("click", () => { selectedColor = btn.dataset.col; drawDetail(); }));
    content.querySelector("#detailQtyMinus")?.addEventListener("click", () => { if (selectedQty > 1) { selectedQty--; drawDetail(); } });
    content.querySelector("#detailQtyPlus")?.addEventListener("click", () => { if (selectedQty < 15) { selectedQty++; drawDetail(); } });
    content.querySelector("#detailAddToCartBtn")?.addEventListener("click", () => { addToCart(product.id, selectedSize, selectedColor, selectedQty); closeProductDetail(); });
  }

  drawDetail();
  overlay?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeProductDetail() {
  document.getElementById("productModalOverlay")?.classList.add("hidden");
  document.body.style.overflow = "";
}

function addToCart(productId, size = 42, color = "Oq", qty = 1) {
  const product = state.products.find((p) => p.id === Number(productId));
  if (!product) return;
  const existingIndex = state.cart.findIndex((item) => item.id === product.id && item.size === size && item.color === color);
  if (existingIndex > -1) state.cart[existingIndex].qty += qty;
  else state.cart.push({ id: product.id, name: product.name, brand: product.brand, price: product.price, img: product.img, size, color, qty });
  saveCartToStorage();
  renderCartUI();
  showToast(`${product.name} (${size} EU, ${color}) savatchaga qo‘shildi!`, "success");
}

function updateCartItemQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  const nextQty = item.qty + delta;
  if (nextQty <= 0) { removeCartItem(index); return; }
  item.qty = nextQty;
  saveCartToStorage();
  renderCartUI();
}

function removeCartItem(index) {
  const removed = state.cart[index];
  state.cart.splice(index, 1);
  saveCartToStorage();
  renderCartUI();
  if (removed) showToast(`${removed.name} savatchadan o‘chirildi`, "info");
}

function clearCart() {
  state.cart = [];
  saveCartToStorage();
  renderCartUI();
  showToast("Savatcha tozalandi", "info");
}

function renderCartUI() {
  const badge = document.getElementById("cartCountBadge");
  const drawerCount = document.getElementById("drawerItemCount");
  const totalQtyEl = document.getElementById("cartTotalQty");
  const totalPriceEl = document.getElementById("cartTotalPrice");
  const container = document.getElementById("cartItemsContainer");

  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (badge) badge.textContent = String(totalQty);
  if (drawerCount) drawerCount.textContent = `${totalQty} ta mahsulot`;
  if (totalQtyEl) totalQtyEl.textContent = `${totalQty} ta`;
  if (totalPriceEl) totalPriceEl.textContent = formatPrice(totalPrice);
  if (!container) return;

  if (state.cart.length === 0) {
    container.innerHTML = `<div class="cart-empty-box"><i class="fa-solid fa-bag-shopping"></i><h4>Savatchangiz bo‘sh</h4><p style="font-size:0.86rem;color:var(--text-muted);margin-top:6px;">Katalogdan o‘zingizga yoqqan krasovkani tanlang va savatchaga qo‘shing.</p></div>`;
    return;
  }

  container.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item-card">
      <img src="${item.img}" alt="${item.name}" class="cart-item-img" onerror="this.onerror=null;this.src=FALLBACK_SNEAKER_SVG;" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-meta">${item.brand} • ${item.size} EU • ${item.color}</div>
        <div class="cart-item-bottom">
          <div class="qty-stepper">
            <button type="button" onclick="updateCartItemQty(${idx}, -1)"><i class="fa-solid fa-minus"></i></button>
            <span>${item.qty}</span>
            <button type="button" onclick="updateCartItemQty(${idx}, 1)"><i class="fa-solid fa-plus"></i></button>
          </div>
          <div class="cart-item-price-del">
            <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
            <button type="button" class="remove-cart-item" onclick="removeCartItem(${idx})" title="O‘chirish"><i class="fa-solid fa-trash-can"></i></button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function initCartDrawer() {
  const openBtn = document.getElementById("openCartBtn");
  const closeBtn = document.getElementById("closeCartBtn");
  const overlay = document.getElementById("cartOverlay");
  const drawer = document.getElementById("cartDrawer");
  const clearBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");

  function openCart() { drawer?.classList.add("open"); overlay?.classList.remove("hidden"); document.body.style.overflow = "hidden"; }
  function closeCart() { drawer?.classList.remove("open"); overlay?.classList.add("hidden"); document.body.style.overflow = ""; }

  openBtn?.addEventListener("click", openCart);
  closeBtn?.addEventListener("click", closeCart);
  overlay?.addEventListener("click", closeCart);
  clearBtn?.addEventListener("click", clearCart);

  checkoutBtn?.addEventListener("click", () => {
    if (state.cart.length === 0) { showToast("Avval savatchaga mahsulot qo‘shing!", "error"); return; }
    const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const banner = document.getElementById("checkoutTotalAmount");
    if (banner) banner.textContent = formatPrice(totalPrice);
    closeCart();
    document.getElementById("checkoutModalOverlay")?.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });

  renderCartUI();
}

function initCheckoutModal() {
  const overlay = document.getElementById("checkoutModalOverlay");
  const closeBtn = document.getElementById("closeCheckoutModalBtn");
  const form = document.getElementById("checkoutForm");

  function closeCheckout() { overlay?.classList.add("hidden"); document.body.style.overflow = ""; }
  closeBtn?.addEventListener("click", closeCheckout);
  overlay?.addEventListener("click", (e) => { if (e.target === overlay) closeCheckout(); });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("chkName").value.trim();
    const phone = document.getElementById("chkPhone").value.trim();
    const city = document.getElementById("chkCity").value.trim();
    const address = document.getElementById("chkAddress").value.trim();

    let valid = true;
    document.getElementById("errChkName").textContent = name.length < 2 ? "Ism va familiyani kiriting" : "";
    if (name.length < 2) valid = false;
    document.getElementById("errChkPhone").textContent = phone.length < 7 ? "Telefon raqamni kiriting" : "";
    if (phone.length < 7) valid = false;
    document.getElementById("errChkCity").textContent = city.length < 2 ? "Shaharni kiriting" : "";
    if (city.length < 2) valid = false;
    document.getElementById("errChkAddress").textContent = address.length < 4 ? "Manzilni to‘liq kiriting" : "";
    if (address.length < 4) valid = false;
    if (!valid) return;

    const orderNum = `SNK-${Math.floor(100000 + Math.random() * 900000)}`;
    state.cart = [];
    saveCartToStorage();
    renderCartUI();
    form.reset();
    closeCheckout();
    showToast(`Buyurtma #${orderNum} qabul qilindi! Tez orada bog‘lanamiz.`, "success");
  });
}

function initAuthModal() {
  const openBtn = document.getElementById("openAuthBtn");
  const closeBtn = document.getElementById("closeAuthModalBtn");
  const overlay = document.getElementById("authModalOverlay");
  const tabRegister = document.getElementById("tabRegisterBtn");
  const tabLogin = document.getElementById("tabLoginBtn");
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");

  updateAuthButtonLabel();

  function openAuth() { overlay?.classList.remove("hidden"); document.body.style.overflow = "hidden"; }
  function closeAuth() { overlay?.classList.add("hidden"); document.body.style.overflow = ""; }

  openBtn?.addEventListener("click", openAuth);
  closeBtn?.addEventListener("click", closeAuth);
  overlay?.addEventListener("click", (e) => { if (e.target === overlay) closeAuth(); });

  tabRegister?.addEventListener("click", () => {
    tabRegister.classList.add("active"); tabLogin.classList.remove("active");
    registerForm?.classList.remove("hidden"); loginForm?.classList.add("hidden");
  });

  tabLogin?.addEventListener("click", () => {
    tabLogin.classList.add("active"); tabRegister.classList.remove("active");
    loginForm?.classList.remove("hidden"); registerForm?.classList.add("hidden");
  });

  registerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = document.getElementById("regFullName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;

    const errName = document.getElementById("errFullName");
    const errPhone = document.getElementById("errPhone");
    const errEmail = document.getElementById("errEmail");
    const errPass = document.getElementById("errPassword");
    const errConfirm = document.getElementById("errConfirmPassword");
    const successBox = document.getElementById("authSuccessBox");

    errName.textContent = errPhone.textContent = errEmail.textContent = errPass.textContent = errConfirm.textContent = "";
    successBox?.classList.add("hidden");

    let ok = true;
    if (fullName.split(" ").filter(Boolean).length < 2) { errName.textContent = "Ism va familiyani to‘liq kiriting."; ok = false; }
    if (!/^[+0-9\s()-]{9,18}$/.test(phone)) { errPhone.textContent = "To‘g‘ri telefon raqam kiriting."; ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errEmail.textContent = "Yaroqli email manzil kiriting."; ok = false; }
    if (password.length < 6) { errPass.textContent = "Parol kamida 6 ta belgi bo‘lishi kerak."; ok = false; }
    if (confirmPassword !== password) { errConfirm.textContent = "Parollar mos kelmadi."; ok = false; }
    if (!ok) return;

    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");
    const newUser = { fullName, phone, email, password };
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));
    updateAuthButtonLabel();

    if (successBox) { successBox.textContent = `Tabriklaymiz, ${fullName}! Ro‘yxatdan muvaffaqiyatli o‘tdingiz.`; successBox.classList.remove("hidden"); }
    showToast(`Xush kelibsiz, ${fullName}!`, "success");
    registerForm.reset();
  });

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const errEmail = document.getElementById("errLoginEmail");
    const errPass = document.getElementById("errLoginPassword");
    const successBox = document.getElementById("loginSuccessBox");

    errEmail.textContent = errPass.textContent = "";
    successBox?.classList.add("hidden");

    let ok = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errEmail.textContent = "Email manzilni to‘g‘ri kiriting."; ok = false; }
    if (!password) { errPass.textContent = "Parolni kiriting."; ok = false; }
    if (!ok) return;

    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");
    const matched = users.find((u) => u.email === email && u.password === password);
    const activeUser = matched || { fullName: email.split("@")[0], email };
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(activeUser));
    updateAuthButtonLabel();

    if (successBox) { successBox.textContent = `Tizimga kirdingiz: ${activeUser.fullName}`; successBox.classList.remove("hidden"); }
    showToast(`Tizimga muvaffaqiyatli kirdingiz (${activeUser.fullName})`, "success");
  });
}

function updateAuthButtonLabel() {
  const label = document.getElementById("authBtnLabel");
  if (!label) return;
  try {
    const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || "null");
    label.textContent = user && user.fullName ? user.fullName.split(" ")[0] : "Ro‘yxatdan o‘tish";
  } catch { label.textContent = "Ro‘yxatdan o‘tish"; }
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { elements.forEach((el) => el.classList.add("visible")); return; }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.08 });
  elements.forEach((el) => observer.observe(el));
}

function initModalsEscapeClose() {
  document.getElementById("closeProductModalBtn")?.addEventListener("click", closeProductDetail);
  document.getElementById("productModalOverlay")?.addEventListener("click", (e) => { if (e.target.id === "productModalOverlay") closeProductDetail(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductDetail();
      document.getElementById("authModalOverlay")?.classList.add("hidden");
      document.getElementById("checkoutModalOverlay")?.classList.add("hidden");
      document.getElementById("cartDrawer")?.classList.remove("open");
      document.getElementById("cartOverlay")?.classList.add("hidden");
      document.body.style.overflow = "";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initTheme();
  initNavbar();
  initHero();
  initCarousel();
  renderBrandsGrid();
  renderTypePills();
  initFilters();
  initCartDrawer();
  initCheckoutModal();
  initAuthModal();
  initModalsEscapeClose();
  applyFiltersAndRender();
  initScrollReveal();

  setTimeout(() => document.getElementById("preloader")?.classList.add("fade-out"), 450);
});