/**
 * DoğaBilge AI A.Ş. — Commercial Store Logic (magaza.html)
 * Null-safe vanilla JavaScript for theme sync, dynamic product grid,
 * multi-facet filtering & sorting, persistent favorites/cart, DOGA15 coupon,
 * product quick-view modal, B2B institutional quotes, and checkout validation.
 */
(() => {
  'use strict';

  const THEME_STORAGE_KEY = 'dogabilge-theme';
  const CART_STORAGE_KEY = 'dogabilge-store-cart';
  const FAVS_STORAGE_KEY = 'dogabilge-store-favs';
  const COUPON_STORAGE_KEY = 'dogabilge-store-coupon';

  const FREE_SHIPPING_THRESHOLD = 1500;
  const STANDARD_SHIPPING_FEE = 89;
  const COUPON_CODE = 'DOGA15';
  const COUPON_RATE = 0.15;

  const PRODUCTS = [
    {
      id: 'solar-orman-sensor',
      name: 'SolarAI Orman & Bahçe Akustik Sensör Kiti',
      category: 'sensor',
      categoryLabel: 'Doğa Sensörleri',
      price: 4290,
      oldPrice: 5150,
      rating: 4.9,
      reviewCount: 142,
      soldCount: 680,
      badge: 'Çok Satan',
      freeShip: true,
      ecoCert: true,
      deliveryTime: '24 Saatte Kargo',
      shortDesc:
        'Ağaç gövdesine takılan güneş enerjili mikrofon; yangın çıtırtısını ve motorlu testere sesini daha ormanda yakalar.',
      specs: [
        '3W monokristal güneş paneli ve 7 gün pil özerkliği',
        'LoRaWAN 8 km kablosuz menzil',
        'IP67 su ve toz korumalı geri dönüştürülmüş gövde',
        'DoğaBilge Bulut Panosu ile anlık uyarı'
      ],
      icon: 'bi-soundwave',
      accent: 'emerald'
    },
    {
      id: 'ekosinif-stem-seti',
      name: 'EkoSınıf Arduino + Yapay Zeka STEM Eğitim Seti',
      category: 'egitim',
      categoryLabel: 'STEM & Eğitim',
      price: 2450,
      oldPrice: 2990,
      rating: 4.8,
      reviewCount: 215,
      soldCount: 1140,
      badge: 'Okul Favorisi',
      freeShip: true,
      ecoCert: true,
      deliveryTime: '24 Saatte Kargo',
      shortDesc:
        'Ortaokul ve lise sınıfları için toprak nemi, ışık ve sıcaklık verisi toplayan 18 deneylik Türkçe YZ öğrenme kiti.',
      specs: [
        'Mikrodenetleyici kart + 8 çevre sensörü',
        '180 sayfa Türkçe proje ve deney kılavuzu',
        'Çevrimdışı blok ve Python kodlama desteği',
        '30 öğrenciye kadar sınıf paylaşımına uygun'
      ],
      icon: 'bi-cpu-fill',
      accent: 'amber'
    },
    {
      id: 'suizi-damla-modul',
      name: 'Suİzi Akıllı Damla Sulama & Toprak Nem Modülü',
      category: 'sensor',
      categoryLabel: 'Doğa Sensörleri',
      price: 1890,
      oldPrice: 2350,
      rating: 4.7,
      reviewCount: 98,
      soldCount: 520,
      badge: 'Su Tasarrufu',
      freeShip: true,
      ecoCert: true,
      deliveryTime: '24 Saatte Kargo',
      shortDesc:
        'Toprak nem probunu ve 7 günlük yağış tahminini birlikte okur; otomatik vanayla sulama suyundan %41’e kadar tasarruf ettirir.',
      specs: [
        'Kapasitif korozyon dirençli toprak nem probu',
        '12V solenoid vana akıllı röle çıkışı',
        '7 günlük hava tahmini destekli sulama planı',
        'Mobil ve web üzerinden uzaktan izleme'
      ],
      icon: 'bi-droplet-half',
      accent: 'sky'
    },
    {
      id: 'gunes-hava-istasyonu',
      name: 'Güneş Enerjili Eko-Mikro Hava Kalitesi İstasyonu',
      category: 'enerji',
      categoryLabel: 'Yeşil Enerji',
      price: 5690,
      oldPrice: 6490,
      rating: 4.6,
      reviewCount: 64,
      soldCount: 290,
      badge: 'Eko Seçim',
      freeShip: true,
      ecoCert: true,
      deliveryTime: '48 Saatte Kargo',
      shortDesc:
        'Okul bahçeleri ve belediye parkları için PM2.5, CO₂ eşdeğeri, UV ve rüzgar ölçen şebekeden bağımsız güneş enerjili istasyon.',
      specs: [
        'Lazer partikül (PM2.5/PM10) ve CO₂ sensörü',
        'Entegre 6W güneş paneli ve LiFePO4 batarya',
        'Açık CSV/JSON eğitim veri akışı API\'si',
        '2 yıl DoğaBilge AI A.Ş. saha garantisi'
      ],
      icon: 'bi-sun-fill',
      accent: 'amber'
    },
    {
      id: 'biyokalkan-kamera',
      name: 'BiyoKalkan Akıllı Biyo-Gözlem Doğa Kamerası',
      category: 'sensor',
      categoryLabel: 'Doğa Sensörleri',
      price: 6850,
      oldPrice: 7800,
      rating: 4.9,
      reviewCount: 53,
      soldCount: 185,
      badge: 'Yeni Nesil',
      freeShip: true,
      ecoCert: true,
      deliveryTime: '48 Saatte Kargo',
      shortDesc:
        'Kuşları ve böcekleri ürkütmeden görüntüleyen, türleri cihaz içinde tanıyan sessiz gece görüşlü doğa kamerası.',
      specs: [
        'Cihaz içi TinyML tür tanıma (240+ Anadolu türü)',
        '940nm görünmez kızılötesi gece görüşü',
        '20 MP fotoğraf + 1080p sessiz tetikleme',
        'Güneş destekli 45 gün bekleme süresi'
      ],
      icon: 'bi-camera-video-fill',
      accent: 'emerald'
    },
    {
      id: 'ogretmen-mufredat-paketi',
      name: 'YZ & Ekoloji Öğretmen Müfredat ve Atölye Paketi',
      category: 'egitim',
      categoryLabel: 'STEM & Eğitim',
      price: 790,
      oldPrice: 990,
      rating: 4.4,
      reviewCount: 176,
      soldCount: 890,
      badge: 'İndirimli',
      freeShip: false,
      ecoCert: true,
      deliveryTime: '24 Saatte Kargo',
      shortDesc:
        'MEB kazanımlarıyla uyumlu 24 haftalık iklim okuryazarlığı, veri bilimi ve doğa etiği ders planları ve sunum seti.',
      specs: [
        '24 haftalık hazır slayt ve çalışma kağıtları',
        '50+ ölçme-değerlendirme rubriği ve quiz bankası',
        'İnternetsiz USB + dijital bulut erişimi',
        '1 yıllık ücretsiz müfredat güncellemesi'
      ],
      icon: 'bi-book-half',
      accent: 'amber'
    },
    {
      id: 'kampus-karbon-lisans',
      name: 'Kampüs KarbonPusula Analitik Yazılım Lisansı (Yıllık)',
      category: 'yazilim',
      categoryLabel: 'Yazılım & Veri',
      price: 3490,
      oldPrice: 4200,
      rating: 4.5,
      reviewCount: 47,
      soldCount: 210,
      badge: 'Kurumsal',
      freeShip: true,
      ecoCert: true,
      deliveryTime: 'Aynı Gün Dijital Teslimat',
      shortDesc:
        'Okul ve belediye binalarının elektrik, su ve ısınma faturalarından karbon yükünü otomatik hesaplayan yönetim paneli.',
      specs: [
        'Otomatik fatura OCR ve karbon hesaplama motoru',
        'Yeşil enerji saatine göre iş yükü zamanlama',
        'Aylık PDF enerji ve su raporu oluşturma',
        '25 kullanıcıya kadar öğretmen/öğrenci rolü'
      ],
      icon: 'bi-cloud-check-fill',
      accent: 'teal'
    },
    {
      id: 'kompost-geridonusum-kiti',
      name: 'Akıllı Kompost & Geri Dönüşüm Sınıf Laboratuvar Kiti',
      category: 'egitim',
      categoryLabel: 'STEM & Eğitim',
      price: 1350,
      oldPrice: null,
      rating: 4.3,
      reviewCount: 82,
      soldCount: 410,
      badge: 'Sıfır Atık',
      freeShip: false,
      ecoCert: true,
      deliveryTime: '24 Saatte Kargo',
      shortDesc:
        'Sıcaklık, nem ve gaz sensörleriyle organik atıkların gübreye dönüşümünü canlı izleten uygulamalı sıfır atık kiti.',
      specs: [
        'Geri dönüştürülmüş biyopolimer kompost haznesi',
        'Dijital sıcaklık ve nem probu (LCD ekranlı)',
        '8 haftalık gözlem günlüğü ve deney kartları',
        'İlkokul ve ortaokul sınıflarına uygun güvenli yapı'
      ],
      icon: 'bi-recycle',
      accent: 'emerald'
    },
    {
      id: 'tinyml-solar-node',
      name: 'Güneş Enerjili TinyML Uç Bilişim Güç Ünitesi',
      category: 'enerji',
      categoryLabel: 'Yeşil Enerji',
      price: 2950,
      oldPrice: 3450,
      rating: 4.2,
      reviewCount: 39,
      soldCount: 160,
      badge: null,
      freeShip: true,
      ecoCert: false,
      deliveryTime: '24 Saatte Kargo',
      shortDesc:
        'Dış mekan IoT ve yapay zeka sensör düğümlerini kesintisiz çalıştırmak için MPPT şarj kontrollü kompakt solar güç kutusu.',
      specs: [
        '5W katlanır yüksek verimli solar panel',
        'Akıllı MPPT şarj + 10.000 mAh LiFePO4 paket',
        'USB-C ve 5V/3.3V regüle sensör çıkışı',
        'IP65 dış mekan montaj kelepçesi dahil'
      ],
      icon: 'bi-battery-charging',
      accent: 'teal'
    },
    {
      id: 'biyoses-akustik-kit',
      name: 'BiyoSes Kuş & Tozlayıcı Akustik Tanıma Kiti',
      category: 'sensor',
      categoryLabel: 'Doğa Sensörleri',
      price: 3790,
      oldPrice: 4490,
      rating: 4.8,
      reviewCount: 61,
      soldCount: 245,
      badge: 'Yeni Ürün',
      freeShip: true,
      ecoCert: true,
      deliveryTime: '24 Saatte Kargo',
      shortDesc:
        'Okul korulukları ve milli parklar için kuş ötüşü ile arı vızıltısını ayırıp biyoçeşitlilik sayımı çıkaran mikrofon ünitesi.',
      specs: [
        '140+ Anadolu kuş ve tozlayıcı böcek ses modeli',
        'Çift yönlü rüzgar filtreli MEMS mikrofon',
        'Güneş destekli 10 gün kesintisiz saha kaydı',
        'IP66 dış mekan gövde ve açık CSV veri çıktısı'
      ],
      icon: 'bi-mic-fill',
      accent: 'emerald'
    },
    {
      id: 'ruzgar-gunes-deney-seti',
      name: 'EkoSınıf Masaüstü Mini Rüzgar & Güneş Deney Seti',
      category: 'egitim',
      categoryLabel: 'STEM & Eğitim',
      price: 1650,
      oldPrice: 1990,
      rating: 4.7,
      reviewCount: 109,
      soldCount: 470,
      badge: 'Atölye Seti',
      freeShip: true,
      ecoCert: true,
      deliveryTime: '24 Saatte Kargo',
      shortDesc:
        'Sınıfta rüzgar türbini kanat açısı ve güneş paneli eğimini değiştirerek elektrik üretimini ölçtüren güvenli STEM kiti.',
      specs: [
        '3 farklı açılı türbin kanadı + 2W mini solar panel',
        'OLED anlık watt ve voltaj ölçüm ekranı',
        '12 derslik Türkçe yenilenebilir enerji deney kartı',
        'Biyopolimer güvenli taban ve lehimsiz geçme kablolar'
      ],
      icon: 'bi-wind',
      accent: 'amber'
    },
    {
      id: 'belediye-su-veri-api',
      name: 'Belediye Su-Veri API & Yapay Zeka Uyarı Modülü',
      category: 'yazilim',
      categoryLabel: 'Yazılım & Veri',
      price: 4950,
      oldPrice: 5800,
      rating: 4.6,
      reviewCount: 34,
      soldCount: 120,
      badge: 'Kurumsal API',
      freeShip: true,
      ecoCert: true,
      deliveryTime: 'Aynı Gün Dijital Teslimat',
      shortDesc:
        'Park sulama hatları ve tarım kooperatifleri için toprak nemi, kaçak akış ve kuraklık alarmı üreten yıllık bulut API paketi.',
      specs: [
        '500 adede kadar saha sensöründen anlık REST/MQTT veri',
        'Boru kaçak ve aşırı sulama yapay zeka uyarısı',
        'İlçe bazlı haftalık su tasarrufu PDF/Excel raporu',
        '24 saat öncelikli Ankara Ar-Ge teknik desteği'
      ],
      icon: 'bi-diagram-3-fill',
      accent: 'sky'
    }
  ];

  const PRODUCT_MAP = new Map(PRODUCTS.map((p) => [p.id, p]));
  const CATEGORY_NAMES = {
    all: 'Tüm Ürünler',
    sensor: 'Akıllı Sensörler',
    egitim: 'STEM & Eğitim',
    enerji: 'Yeşil Enerji',
    yazilim: 'YZ Yazılım & Lisans'
  };

  const byId = (id) => document.getElementById(id);

  function safeStorageGet(key) {
    try {
      return window.localStorage ? window.localStorage.getItem(key) : null;
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch (_) {
      // Ignore storage quota / privacy mode errors
    }
  }

  function safeParseJson(raw, fallback) {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTL(amount) {
    const num = Number(amount);
    if (!Number.isFinite(num)) return '0 TL';
    return `${Math.round(num).toLocaleString('tr-TR')} TL`;
  }

  function normalizeTurkishSearch(text) {
    return String(text || '')
      .replace(/İ/g, 'i')
      .replace(/I/g, 'i')
      .replace(/ı/g, 'i')
      .toLocaleLowerCase('tr-TR')
      .trim();
  }

  function showStoreToast(message, variant = 'success') {
    const toastEl = byId('storeToast');
    const toastMsgEl = byId('storeToastMessage');
    if (toastMsgEl) {
      toastMsgEl.textContent = message;
    }
    if (!toastEl) return;

    toastEl.classList.remove('text-bg-success', 'text-bg-warning', 'text-bg-danger', 'text-bg-info');
    toastEl.classList.add(`text-bg-${variant}`);

    if (window.bootstrap && typeof window.bootstrap.Toast === 'function') {
      const instance = window.bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3500 });
      if (instance && typeof instance.show === 'function') {
        instance.show();
        return;
      }
    }
    toastEl.classList.add('show');
  }

  function renderStarsHtml(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating - fullStars >= 0.4;
    let html = '';
    for (let i = 0; i < 5; i += 1) {
      if (i < fullStars) {
        html += '<i class="bi bi-star-fill text-solar" aria-hidden="true"></i>';
      } else if (i === fullStars && hasHalf) {
        html += '<i class="bi bi-star-half text-solar" aria-hidden="true"></i>';
      } else {
        html += '<i class="bi bi-star text-solar opacity-50" aria-hidden="true"></i>';
      }
    }
    return html;
  }

  /* -------------------------------------------------------------------------
   * 1. Theme Sync (Shared localStorage key with index.html)
   * ---------------------------------------------------------------------- */
  function initStoreTheme() {
    const htmlEl = document.documentElement;
    const toggleBtn = byId('storeThemeToggleBtn');

    function applyTheme(theme) {
      const isDark = theme === 'dark';
      htmlEl.classList.toggle('dark', isDark);
      htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
      htmlEl.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');

      if (!toggleBtn) return;
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute('aria-label', isDark ? 'Aydınlık moda geç' : 'Gece moduna geç');

      const iconEl = toggleBtn.querySelector('i');
      if (iconEl) {
        iconEl.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
        iconEl.setAttribute('aria-hidden', 'true');
      }
      const labelEl = toggleBtn.querySelector('span');
      if (labelEl) {
        labelEl.textContent = isDark ? 'Aydınlık Mod' : 'Gece Modu';
      }
    }

    const saved = safeStorageGet(THEME_STORAGE_KEY);
    applyTheme(saved === 'dark' ? 'dark' : 'light');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const nextTheme = htmlEl.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(nextTheme);
        safeStorageSet(THEME_STORAGE_KEY, nextTheme);
      });
    }

    window.addEventListener('pageshow', () => {
      const latest = safeStorageGet(THEME_STORAGE_KEY);
      applyTheme(latest === 'dark' ? 'dark' : 'light');
    });

    window.addEventListener('storage', (event) => {
      if (event.key === THEME_STORAGE_KEY && (event.newValue === 'dark' || event.newValue === 'light')) {
        applyTheme(event.newValue);
      }
    });
  }

  function smoothScrollToElement(targetEl) {
    if (!targetEl) return;
    const navbar = byId('storeNavbar');
    const offset = (navbar ? navbar.offsetHeight : 0) + 12;
    const top = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top, behavior: 'smooth' });
  }

  function closeMobileStoreNav() {
    const navCollapse = byId('storeNavCollapse');
    if (!navCollapse || !navCollapse.classList.contains('show')) return;
    if (window.bootstrap && typeof window.bootstrap.Collapse === 'function') {
      window.bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false }).hide();
    } else {
      navCollapse.classList.remove('show');
    }
  }

  /* -------------------------------------------------------------------------
   * 2. Navigation, Smooth Scroll & Back-to-Top
   * ---------------------------------------------------------------------- */
  function initStoreScrollAndNav() {
    const backToTopBtn = byId('storeBackToTopBtn');
    const navCollapse = byId('storeNavCollapse');

    const normalizedPathname = (window.location && window.location.pathname ? window.location.pathname : '/magaza')
      .replace(/\/+$/, '')
      .replace(/\.html$/i, '') || '/';
    if (navCollapse && normalizedPathname === '/magaza') {
      navCollapse.querySelectorAll('.nav-link[href="#storeCatalog"]').forEach((link) => {
        link.classList.add('active');
      });
    }

    document.addEventListener('click', (event) => {
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      if (href === '#' || !href.startsWith('#')) return;
      const targetEl = byId(href.slice(1));
      if (!targetEl) return;

      event.preventDefault();
      smoothScrollToElement(targetEl);
      closeMobileStoreNav();
    });

    if (backToTopBtn) {
      const updateBackToTop = () => {
        const y = window.scrollY || window.pageYOffset || 0;
        backToTopBtn.classList.toggle('d-none', y <= 320);
      };
      window.addEventListener('scroll', updateBackToTop, { passive: true });
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      updateBackToTop();
    }
  }

  /* -------------------------------------------------------------------------
   * 3. Store State, Filtering, Cart, Favorites, Modals & Checkout
   * ---------------------------------------------------------------------- */
  function initStoreApp() {
    const filterState = {
      category: 'all',
      search: '',
      minPrice: 0,
      maxPrice: 25000,
      minRating: 0,
      freeShip: false,
      ecoCert: false,
      sort: 'featured'
    };

    // Load persisted favorites
    const rawFavs = safeParseJson(safeStorageGet(FAVS_STORAGE_KEY), []);
    let favorites = Array.isArray(rawFavs)
      ? rawFavs.filter((id) => typeof id === 'string' && PRODUCT_MAP.has(id))
      : [];

    // Load persisted cart
    const rawCart = safeParseJson(safeStorageGet(CART_STORAGE_KEY), []);
    let cart = Array.isArray(rawCart)
      ? rawCart
          .filter((item) => item && typeof item.id === 'string' && PRODUCT_MAP.has(item.id))
          .map((item) => ({
            id: item.id,
            qty: Math.min(99, Math.max(1, Math.round(Number(item.qty) || 1)))
          }))
      : [];

    let activeCoupon = safeStorageGet(COUPON_STORAGE_KEY) === COUPON_CODE ? COUPON_CODE : '';
    let activeModalProductId = null;
    let checkoutContext = { mode: 'cart', quotePackage: '', quotePrice: '' };

    function bindImageFallbacks(container, iconSizeClass) {
      if (!container) return;
      container.querySelectorAll('img[data-fallback-icon]').forEach((img) => {
        img.onerror = () => {
          if (img.dataset.fallbackApplied === 'true') return;
          img.dataset.fallbackApplied = 'true';
          const iconClass = img.getAttribute('data-fallback-icon') || 'bi-box-seam';
          const parent = img.parentElement;
          if (parent) {
            parent.classList.remove(
              'store-card-thumb--photo',
              'store-modal-visual--photo',
              'store-mini-thumb--photo'
            );
          }
          const icon = document.createElement('i');
          icon.className = `bi ${iconClass} ${iconSizeClass}`;
          icon.setAttribute('aria-hidden', 'true');
          img.replaceWith(icon);
        };
      });
    }

    function triggerAnimationClass(el, className) {
      if (!el) return;
      el.classList.remove(className);
      void el.offsetWidth;
      el.classList.add(className);
    }

    // DOM References
    const productGrid = byId('storeProductGrid');
    const resultCountEl = byId('storeResultCount');
    const activeChipsEl = byId('activeFilterChips');
    const emptyStateEl = byId('storeEmptyState');

    const catButtons = Array.from(document.querySelectorAll('[data-store-cat]'));
    const ratingButtons = Array.from(document.querySelectorAll('[data-min-rating]'));
    const priceMaxRange = byId('priceMaxRange');
    const priceMaxLabel = byId('priceMaxLabel');
    const priceMinRange = byId('priceMinRange');
    const priceMinLabel = byId('priceMinLabel');
    const filterFreeShip = byId('filterFreeShip');
    const filterEcoCert = byId('filterEcoCert');
    const sortSelect = byId('storeSortSelect');
    const searchForm = byId('storeSearchForm');
    const searchInput = byId('storeSearchInput');
    const resetFiltersBtn = byId('resetStoreFiltersBtn');
    const emptyResetBtn = byId('emptyResetBtn');

    const copyCouponBtn = byId('copyCouponBtn');

    const favCountBadge = byId('favCountBadge');
    const favEmptyState = byId('favEmptyState');
    const favItemsList = byId('favItemsList');

    const cartCountBadge = byId('cartCountBadge');
    const cartEmptyState = byId('cartEmptyState');
    const cartItemsList = byId('cartItemsList');
    const cartCouponInput = byId('cartCouponInput');
    const applyCouponBtn = byId('applyCouponBtn');
    const couponFeedback = byId('couponFeedback');
    const cartSubtotalEl = byId('cartSubtotal');
    const cartDiscountEl = byId('cartDiscount');
    const cartShippingEl = byId('cartShipping');
    const cartTotalEl = byId('cartTotal');
    const clearCartBtn = byId('clearCartBtn');
    const checkoutBtn = byId('checkoutBtn');

    const productModalEl = byId('storeProductModal');
    const modalVisualEl = byId('storeModalVisual');
    const modalCatEl = byId('storeModalCategory');
    const modalTitleEl = byId('storeModalTitle');
    const modalRatingEl = byId('storeModalRating');
    const modalPriceEl = byId('storeModalPrice');
    const modalOldPriceEl = byId('storeModalOldPrice');
    const modalDescEl = byId('storeModalDesc');
    const modalSpecsEl = byId('storeModalSpecs');
    const modalQtyMinus = byId('modalQtyMinus');
    const modalQtyInput = byId('modalQtyInput');
    const modalQtyPlus = byId('modalQtyPlus');
    const modalAddToCartBtn = byId('modalAddToCartBtn');

    const checkoutModalEl = byId('checkoutModal');
    const checkoutModalTitleEl = byId('checkoutModalTitle');
    const checkoutSummaryEl = byId('checkoutSummaryText');
    const checkoutForm = byId('checkoutForm');
    const checkoutNameInput = byId('checkoutName');
    const checkoutCompanyInput = byId('checkoutCompany');
    const checkoutEmailInput = byId('checkoutEmail');
    const checkoutAddressInput = byId('checkoutAddress');
    const checkoutPaymentSelect = byId('checkoutPayment');

    function persistFavorites() {
      safeStorageSet(FAVS_STORAGE_KEY, JSON.stringify(favorites));
    }

    function persistCart() {
      safeStorageSet(CART_STORAGE_KEY, JSON.stringify(cart));
    }

    function persistCoupon() {
      safeStorageSet(COUPON_STORAGE_KEY, activeCoupon);
    }

    function computeCartTotals() {
      let itemCount = 0;
      let subtotal = 0;
      let allFreeShipping = cart.length > 0;

      cart.forEach((entry) => {
        const product = PRODUCT_MAP.get(entry.id);
        if (!product) return;
        itemCount += entry.qty;
        subtotal += product.price * entry.qty;
        if (!product.freeShip) {
          allFreeShipping = false;
        }
      });

      const discount = activeCoupon === COUPON_CODE ? Math.round(subtotal * COUPON_RATE) : 0;
      const discountedSubtotal = Math.max(0, subtotal - discount);
      const isFreeShipping =
        cart.length === 0 || allFreeShipping || discountedSubtotal >= FREE_SHIPPING_THRESHOLD;
      const shipping = cart.length === 0 ? 0 : isFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
      const total = discountedSubtotal + shipping;

      return { itemCount, subtotal, discount, shipping, total, isFreeShipping };
    }

    /* ----- Filtering & Product Grid ----- */
    function getFilteredProducts() {
      const searchNorm = normalizeTurkishSearch(filterState.search);

      const list = PRODUCTS.filter((product) => {
        if (filterState.category !== 'all' && product.category !== filterState.category) {
          return false;
        }
        if (product.price < filterState.minPrice || product.price > filterState.maxPrice) {
          return false;
        }
        if (product.rating < filterState.minRating) {
          return false;
        }
        if (filterState.freeShip && !product.freeShip) {
          return false;
        }
        if (filterState.ecoCert && !product.ecoCert) {
          return false;
        }
        if (searchNorm) {
          const haystack = normalizeTurkishSearch(
            `${product.name} ${product.categoryLabel} ${product.shortDesc} ${product.specs.join(' ')}`
          );
          if (!haystack.includes(searchNorm)) {
            return false;
          }
        }
        return true;
      });

      const sorted = [...list];
      switch (filterState.sort) {
        case 'price-asc':
          sorted.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          sorted.sort((a, b) => b.price - a.price);
          break;
        case 'rating-desc':
          sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
          break;
        case 'bestseller':
          sorted.sort((a, b) => b.soldCount - a.soldCount);
          break;
        default:
          break;
      }
      return sorted;
    }

    function renderActiveChips() {
      if (!activeChipsEl) return;
      const chips = [];

      if (filterState.category !== 'all') {
        chips.push({
          key: 'category',
          label: `Kategori: ${CATEGORY_NAMES[filterState.category] || filterState.category}`
        });
      }
      if (filterState.search.trim()) {
        chips.push({ key: 'search', label: `Arama: "${filterState.search.trim()}"` });
      }
      if (filterState.minPrice > 0) {
        chips.push({ key: 'minPrice', label: `Min: ${formatTL(filterState.minPrice)}` });
      }
      if (filterState.maxPrice < 25000) {
        chips.push({ key: 'maxPrice', label: `Maks: ${formatTL(filterState.maxPrice)}` });
      }
      if (filterState.minRating > 0) {
        chips.push({ key: 'minRating', label: `Puan: ${filterState.minRating}+` });
      }
      if (filterState.freeShip) {
        chips.push({ key: 'freeShip', label: 'Ücretsiz Kargo' });
      }
      if (filterState.ecoCert) {
        chips.push({ key: 'ecoCert', label: 'Eko Sertifikalı' });
      }

      if (chips.length === 0) {
        activeChipsEl.innerHTML = '';
        return;
      }

      activeChipsEl.innerHTML = chips
        .map(
          (chip) => `
          <button type="button" class="btn btn-sm btn-outline-success rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1 store-filter-chip" data-clear-chip="${escapeHtml(chip.key)}">
            <span>${escapeHtml(chip.label)}</span>
            <i class="bi bi-x" aria-hidden="true"></i>
          </button>`
        )
        .join('');
    }

    function renderProducts(animateCards = true) {
      if (!productGrid) return;
      const filtered = getFilteredProducts();

      if (resultCountEl) {
        resultCountEl.textContent = `${filtered.length} ürün gösteriliyor`;
      }

      if (emptyStateEl) {
        emptyStateEl.classList.toggle('d-none', filtered.length > 0);
      }

      renderActiveChips();

      if (filtered.length === 0) {
        productGrid.innerHTML = '';
        return;
      }

      productGrid.innerHTML = filtered
        .map((product, index) => {
          const isFav = favorites.includes(product.id);
          const discountPercent =
            product.oldPrice && product.oldPrice > product.price
              ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
              : 0;
          const animClass = animateCards ? ' card-filter-enter' : '';
          const animStyle = animateCards ? ` style="animation-delay: ${Math.min(index, 8) * 35}ms"` : '';
          const specHighlights = product.specs
            .slice(0, 2)
            .map(
              (spec) =>
                `<li><i class="bi bi-check2-circle" aria-hidden="true"></i><span>${escapeHtml(spec)}</span></li>`
            )
            .join('');

          return `
            <div class="col-12 col-sm-6 col-xl-4">
              <article class="card store-product-card border-0 shadow-sm rounded-4 h-100 d-flex flex-column overflow-hidden${animClass}"${animStyle}>
                <div class="store-card-thumb store-card-thumb--photo store-accent-${escapeHtml(product.accent)} position-relative d-flex align-items-center justify-content-center">
                  <div class="position-absolute top-0 start-0 p-2 d-flex flex-wrap gap-1">
                    ${product.badge ? `<span class="badge rounded-pill text-bg-dark bg-opacity-75 store-card-badge">${escapeHtml(product.badge)}</span>` : ''}
                    ${discountPercent > 0 ? `<span class="badge rounded-pill text-bg-danger store-card-badge">-%${discountPercent}</span>` : ''}
                  </div>
                  <button
                    type="button"
                    class="btn btn-sm rounded-circle store-card-fav ${isFav ? 'is-fav' : ''}"
                    data-toggle-fav="${escapeHtml(product.id)}"
                    aria-pressed="${isFav ? 'true' : 'false'}"
                    aria-label="${escapeHtml(product.name)} favorilere ekle veya çıkar"
                  >
                    <i class="bi ${isFav ? 'bi-heart-fill text-danger' : 'bi-heart'}" aria-hidden="true"></i>
                  </button>
                  <img
                    class="store-card-thumb-img"
                    src="./assets/products/${escapeHtml(product.id)}.png"
                    alt="${escapeHtml(product.name)}"
                    data-fallback-icon="${escapeHtml(product.icon)}"
                    loading="${index < 3 ? 'eager' : 'lazy'}"
                    decoding="async"
                  >
                  ${
                    product.ecoCert
                      ? '<span class="position-absolute bottom-0 start-0 m-2 badge rounded-pill text-bg-success bg-opacity-90 store-eco-pill"><i class="bi bi-leaf-fill me-1" aria-hidden="true"></i>Eko Sertifika</span>'
                      : ''
                  }
                </div>

                <div class="card-body p-3 p-md-4 d-flex flex-column flex-grow-1">
                  <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                    <span class="small fw-semibold text-emeraldGlow">${escapeHtml(product.categoryLabel)}</span>
                    <div class="d-flex flex-wrap gap-1 justify-content-end">
                      ${
                        product.deliveryTime
                          ? `<span class="badge rounded-pill text-bg-light border store-delivery-pill"><i class="bi bi-clock me-1" aria-hidden="true"></i>${escapeHtml(product.deliveryTime)}</span>`
                          : ''
                      }
                      ${
                        product.freeShip
                          ? '<span class="badge rounded-pill text-bg-light border store-ship-pill"><i class="bi bi-truck me-1" aria-hidden="true"></i>Ücretsiz Kargo</span>'
                          : ''
                      }
                    </div>
                  </div>

                  <h3 class="h6 fw-bold mb-2 store-card-title">${escapeHtml(product.name)}</h3>
                  <p class="small text-body-secondary mb-3 flex-grow-1">${escapeHtml(product.shortDesc)}</p>

                  <ul class="store-card-specs">${specHighlights}</ul>

                  <div class="d-flex align-items-center gap-2 small mb-3">
                    <span class="d-inline-flex align-items-center gap-1 store-rating-stars">${renderStarsHtml(product.rating)}</span>
                    <span class="fw-bold">${product.rating.toFixed(1).replace('.', ',')}</span>
                    <span class="text-body-secondary">(${product.reviewCount})</span>
                    <span class="text-body-secondary ms-auto">${product.soldCount}+ satış</span>
                  </div>

                  <div class="pt-3 border-top d-flex flex-column gap-2">
                    <div class="d-flex align-items-baseline justify-content-between gap-2">
                      <div>
                        ${
                          product.oldPrice
                            ? `<div class="small text-body-secondary text-decoration-line-through store-price-old">${formatTL(product.oldPrice)}</div>`
                            : ''
                        }
                        <div class="h5 fw-bold text-emeraldGlow mb-0 store-price-current">${formatTL(product.price)}</div>
                      </div>
                    </div>

                    <div class="d-flex gap-2 mt-1">
                      <button
                        type="button"
                        class="btn btn-outline-secondary btn-sm rounded-pill px-3 fw-semibold"
                        data-open-product-detail="${escapeHtml(product.id)}"
                      >
                        İncele
                      </button>
                      <button
                        type="button"
                        class="btn btn-success btn-sm rounded-pill px-3 fw-semibold flex-grow-1"
                        data-add-to-cart="${escapeHtml(product.id)}"
                      >
                        <i class="bi bi-bag-plus me-1" aria-hidden="true"></i>Sepete Ekle
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          `;
        })
        .join('');
      bindImageFallbacks(productGrid, 'store-card-icon');
    }

    /* ----- Favorites Rendering ----- */
    function renderFavorites() {
      if (favCountBadge) {
        favCountBadge.textContent = String(favorites.length);
        favCountBadge.classList.toggle('text-bg-danger', favorites.length > 0);
        favCountBadge.classList.toggle('text-bg-secondary', favorites.length === 0);
      }

      if (favEmptyState) {
        favEmptyState.classList.toggle('d-none', favorites.length > 0);
      }

      if (!favItemsList) return;
      if (favorites.length === 0) {
        favItemsList.innerHTML = '';
        return;
      }

      favItemsList.innerHTML = favorites
        .map((id) => {
          const product = PRODUCT_MAP.get(id);
          if (!product) return '';
          return `
            <div class="card border rounded-4 p-3 store-fav-item">
              <div class="d-flex align-items-start gap-3">
                <div class="store-mini-thumb store-mini-thumb--photo store-accent-${escapeHtml(product.accent)} rounded-3 d-flex align-items-center justify-content-center flex-shrink-0">
                  <img class="store-mini-thumb-img" src="./assets/products/${escapeHtml(product.id)}.png" alt="${escapeHtml(product.name)}" data-fallback-icon="${escapeHtml(product.icon)}" loading="lazy" decoding="async">
                </div>
                <div class="flex-grow-1 min-w-0">
                  <h3 class="h6 fw-bold mb-1 text-truncate">${escapeHtml(product.name)}</h3>
                  <div class="fw-bold text-emeraldGlow small mb-2">${formatTL(product.price)}</div>
                  <div class="d-flex gap-2">
                    <button type="button" class="btn btn-success btn-sm rounded-pill px-3" data-fav-add-cart="${escapeHtml(product.id)}">
                      Sepete Ekle
                    </button>
                    <button type="button" class="btn btn-outline-secondary btn-sm rounded-pill px-3" data-fav-remove="${escapeHtml(product.id)}">
                      Çıkar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
      bindImageFallbacks(favItemsList, 'fs-4');
    }

    function toggleFavorite(productId) {
      const product = PRODUCT_MAP.get(productId);
      if (!product) return;

      const idx = favorites.indexOf(productId);
      const added = idx < 0;
      if (!added) {
        favorites.splice(idx, 1);
        showStoreToast(`${product.name} favorilerden çıkarıldı.`, 'info');
      } else {
        favorites.push(productId);
        showStoreToast(`${product.name} favorilere eklendi!`, 'success');
      }
      persistFavorites();
      renderFavorites();
      if (added) {
        triggerAnimationClass(favCountBadge, 'badge-pop');
      }
      renderProducts(false);
    }

    /* ----- Cart Rendering ----- */
    function renderCart() {
      const totals = computeCartTotals();

      if (cartCountBadge) {
        cartCountBadge.textContent = String(totals.itemCount);
      }

      if (cartEmptyState) {
        cartEmptyState.classList.toggle('d-none', cart.length > 0);
      }

      if (cartSubtotalEl) cartSubtotalEl.textContent = formatTL(totals.subtotal);
      if (cartDiscountEl) cartDiscountEl.textContent = `-${formatTL(totals.discount)}`;
      if (cartShippingEl) {
        cartShippingEl.textContent =
          cart.length === 0 ? '0 TL' : totals.shipping === 0 ? 'Ücretsiz (0 TL)' : formatTL(totals.shipping);
      }
      if (cartTotalEl) cartTotalEl.textContent = formatTL(totals.total);

      if (cartCouponInput && activeCoupon && !cartCouponInput.value) {
        cartCouponInput.value = activeCoupon;
      }
      if (couponFeedback && activeCoupon === COUPON_CODE) {
        couponFeedback.className = 'small mt-1 text-emeraldGlow fw-semibold';
        couponFeedback.textContent = `${COUPON_CODE} kuponu aktif (%15 indirim uygulandı).`;
      }

      if (!cartItemsList) return;
      if (cart.length === 0) {
        cartItemsList.innerHTML = '';
        return;
      }

      cartItemsList.innerHTML = cart
        .map((entry) => {
          const product = PRODUCT_MAP.get(entry.id);
          if (!product) return '';
          return `
            <div class="card border rounded-4 p-3 store-cart-item">
              <div class="d-flex align-items-start gap-3">
                <div class="store-mini-thumb store-mini-thumb--photo store-accent-${escapeHtml(product.accent)} rounded-3 d-flex align-items-center justify-content-center flex-shrink-0">
                  <img class="store-mini-thumb-img" src="./assets/products/${escapeHtml(product.id)}.png" alt="${escapeHtml(product.name)}" data-fallback-icon="${escapeHtml(product.icon)}" loading="lazy" decoding="async">
                </div>
                <div class="flex-grow-1 min-w-0">
                  <div class="d-flex justify-content-between align-items-start gap-2">
                    <h3 class="h6 fw-bold mb-1">${escapeHtml(product.name)}</h3>
                    <button
                      type="button"
                      class="btn btn-sm btn-link text-danger p-0"
                      data-cart-remove="${escapeHtml(product.id)}"
                      aria-label="${escapeHtml(product.name)} sepetten kaldır"
                    >
                      <i class="bi bi-trash3" aria-hidden="true"></i>
                    </button>
                  </div>
                  <div class="small text-body-secondary mb-2">${formatTL(product.price)} / adet</div>
                  <div class="d-flex justify-content-between align-items-center">
                    <div class="input-group input-group-sm" style="width: 6.75rem;">
                      <button type="button" class="btn btn-outline-secondary" data-cart-dec="${escapeHtml(product.id)}" aria-label="Adet azalt">-</button>
                      <span class="form-control text-center fw-semibold px-1">${entry.qty}</span>
                      <button type="button" class="btn btn-outline-secondary" data-cart-inc="${escapeHtml(product.id)}" aria-label="Adet artır">+</button>
                    </div>
                    <span class="fw-bold text-emeraldGlow">${formatTL(product.price * entry.qty)}</span>
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
      bindImageFallbacks(cartItemsList, 'fs-4');
    }

    function addToCart(productId, qtyToAdd = 1) {
      const product = PRODUCT_MAP.get(productId);
      if (!product) return;

      const safeQty = Math.min(50, Math.max(1, Math.round(Number(qtyToAdd) || 1)));
      const existing = cart.find((item) => item.id === productId);
      if (existing) {
        existing.qty = Math.min(99, existing.qty + safeQty);
      } else {
        cart.push({ id: productId, qty: safeQty });
      }

      persistCart();
      renderCart();
      triggerAnimationClass(cartCountBadge, 'badge-pop');
      showStoreToast(`${product.name} (${safeQty} adet) sepete eklendi!`, 'success');
    }

    function updateCartQty(productId, delta) {
      const idx = cart.findIndex((item) => item.id === productId);
      if (idx < 0) return;

      const nextQty = cart[idx].qty + delta;
      if (nextQty <= 0) {
        cart.splice(idx, 1);
      } else {
        cart[idx].qty = Math.min(99, nextQty);
      }
      persistCart();
      renderCart();
    }

    function removeFromCart(productId) {
      cart = cart.filter((item) => item.id !== productId);
      persistCart();
      renderCart();
    }

    /* ----- Filter UI Sync & Reset ----- */
    function syncFilterControlsUI() {
      catButtons.forEach((btn) => {
        const isCurrent = (btn.getAttribute('data-store-cat') || 'all') === filterState.category;
        btn.classList.toggle('active', isCurrent);
        btn.classList.toggle('btn-success', isCurrent);
        btn.classList.toggle('fw-semibold', isCurrent);
        btn.classList.toggle('btn-outline-secondary', !isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      ratingButtons.forEach((btn) => {
        const ratingVal = Number(btn.getAttribute('data-min-rating') || '0');
        const isCurrent = ratingVal === filterState.minRating;
        btn.classList.toggle('active', isCurrent);
        btn.classList.toggle('btn-success', isCurrent);
        btn.classList.toggle('btn-outline-secondary', !isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      if (priceMinRange) {
        priceMinRange.value = String(filterState.minPrice);
      }
      if (priceMinLabel) {
        priceMinLabel.textContent = formatTL(filterState.minPrice);
      }
      if (priceMaxRange) {
        priceMaxRange.value = String(filterState.maxPrice);
      }
      if (priceMaxLabel) {
        priceMaxLabel.textContent = formatTL(filterState.maxPrice);
      }
      if (filterFreeShip) {
        filterFreeShip.checked = filterState.freeShip;
      }
      if (filterEcoCert) {
        filterEcoCert.checked = filterState.ecoCert;
      }
      if (sortSelect) {
        sortSelect.value = filterState.sort;
      }
      if (searchInput) {
        searchInput.value = filterState.search;
      }
    }

    function resetAllFilters() {
      filterState.category = 'all';
      filterState.search = '';
      filterState.minPrice = 0;
      filterState.maxPrice = 25000;
      filterState.minRating = 0;
      filterState.freeShip = false;
      filterState.ecoCert = false;
      filterState.sort = 'featured';
      syncFilterControlsUI();
      renderProducts();
    }

    /* ----- Product Quick-View Modal ----- */
    function openProductDetailModal(productId) {
      const product = PRODUCT_MAP.get(productId);
      if (!product || !productModalEl) return;
      activeModalProductId = product.id;

      if (modalVisualEl) {
        modalVisualEl.className = `store-modal-visual store-modal-visual--photo store-accent-${product.accent} rounded-4 text-center d-flex align-items-center justify-content-center`;
        modalVisualEl.innerHTML = `<img class="store-modal-visual-img" src="./assets/products/${escapeHtml(product.id)}.png" alt="${escapeHtml(product.name)}" data-fallback-icon="${escapeHtml(product.icon)}">`;
        bindImageFallbacks(modalVisualEl, 'display-3');
      }
      if (modalCatEl) modalCatEl.textContent = product.categoryLabel;
      if (modalTitleEl) modalTitleEl.textContent = product.name;
      if (modalRatingEl) {
        modalRatingEl.innerHTML = `${renderStarsHtml(product.rating)} <span class="ms-1">${product.rating.toFixed(1).replace('.', ',')}</span> <span class="text-body-secondary">(${product.reviewCount} değerlendirme • ${product.soldCount}+ satış)</span>`;
      }
      if (modalPriceEl) modalPriceEl.textContent = formatTL(product.price);
      if (modalOldPriceEl) {
        modalOldPriceEl.textContent = product.oldPrice ? formatTL(product.oldPrice) : '';
      }
      if (modalDescEl) modalDescEl.textContent = product.shortDesc;
      if (modalSpecsEl) {
        modalSpecsEl.innerHTML = product.specs
          .map(
            (spec) =>
              `<li><i class="bi bi-check2-circle text-emeraldGlow me-2" aria-hidden="true"></i>${escapeHtml(spec)}</li>`
          )
          .join('');
      }
      if (modalQtyInput) {
        modalQtyInput.value = '1';
      }

      if (window.bootstrap && typeof window.bootstrap.Modal === 'function') {
        window.bootstrap.Modal.getOrCreateInstance(productModalEl).show();
      }
    }

    /* ----- Checkout / Institutional Quote Modal ----- */
    function openCheckoutModal(mode, quotePackage = '', quotePrice = '') {
      if (!checkoutModalEl) return;
      checkoutContext = { mode, quotePackage, quotePrice };

      if (checkoutModalTitleEl) {
        checkoutModalTitleEl.innerHTML =
          mode === 'quote'
            ? '<i class="bi bi-building-check text-emeraldGlow me-2" aria-hidden="true"></i>Kurumsal Teklif Talebi'
            : '<i class="bi bi-bag-check text-emeraldGlow me-2" aria-hidden="true"></i>Siparişi Tamamla';
      }

      if (checkoutSummaryEl) {
        if (mode === 'quote') {
          const priceNote = quotePrice ? ` • Tahmini Paket Tutarı: ${quotePrice}` : '';
          checkoutSummaryEl.textContent = `Seçilen Kurumsal Paket: ${quotePackage}${priceNote} — DoğaBilge AI A.Ş. satış ekibimiz 24 saat içinde resmi proforma teklif ve e-Fatura bilginizi iletecektir.`;
        } else {
          const totals = computeCartTotals();
          const couponPart = activeCoupon === COUPON_CODE ? ` (${COUPON_CODE} %15 indirim dahil)` : '';
          checkoutSummaryEl.textContent = `Sepet Özeti: ${totals.itemCount} ürün${couponPart} • Ödenecek Toplam: ${formatTL(totals.total)}`;
        }
      }

      if (checkoutPaymentSelect && mode === 'quote') {
        checkoutPaymentSelect.value = 'teklif';
      }

      if (window.bootstrap && typeof window.bootstrap.Modal === 'function') {
        window.bootstrap.Modal.getOrCreateInstance(checkoutModalEl).show();
      }
    }

    /* ----- Wire Event Listeners ----- */
    catButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterState.category = btn.getAttribute('data-store-cat') || 'all';
        syncFilterControlsUI();
        renderProducts();
      });
    });

    ratingButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterState.minRating = Number(btn.getAttribute('data-min-rating') || '0');
        syncFilterControlsUI();
        renderProducts();
      });
    });

    if (priceMaxRange) {
      priceMaxRange.addEventListener('input', () => {
        filterState.maxPrice = Number(priceMaxRange.value) || 25000;
        if (filterState.maxPrice < filterState.minPrice) {
          filterState.minPrice = filterState.maxPrice;
          if (priceMinRange) priceMinRange.value = String(filterState.minPrice);
          if (priceMinLabel) priceMinLabel.textContent = formatTL(filterState.minPrice);
        }
        if (priceMaxLabel) {
          priceMaxLabel.textContent = formatTL(filterState.maxPrice);
        }
        renderProducts();
      });
    }

    if (priceMinRange) {
      priceMinRange.addEventListener('input', () => {
        filterState.minPrice = Number(priceMinRange.value) || 0;
        if (filterState.minPrice > filterState.maxPrice) {
          filterState.maxPrice = filterState.minPrice;
          if (priceMaxRange) priceMaxRange.value = String(filterState.maxPrice);
          if (priceMaxLabel) priceMaxLabel.textContent = formatTL(filterState.maxPrice);
        }
        if (priceMinLabel) {
          priceMinLabel.textContent = formatTL(filterState.minPrice);
        }
        renderProducts();
      });
    }

    if (filterFreeShip) {
      filterFreeShip.addEventListener('change', () => {
        filterState.freeShip = Boolean(filterFreeShip.checked);
        renderProducts();
      });
    }

    if (filterEcoCert) {
      filterEcoCert.addEventListener('change', () => {
        filterState.ecoCert = Boolean(filterEcoCert.checked);
        renderProducts();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        filterState.sort = sortSelect.value || 'featured';
        renderProducts();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        filterState.search = searchInput.value;
        renderProducts();
      });
      searchInput.addEventListener('search', () => {
        filterState.search = searchInput.value;
        renderProducts();
      });
    }

    if (searchForm) {
      searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        filterState.search = searchInput ? searchInput.value : '';
        renderProducts();
        closeMobileStoreNav();
        const catalogEl = byId('storeCatalog');
        if (catalogEl) {
          smoothScrollToElement(catalogEl);
        }
      });
    }

    if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    if (activeChipsEl) {
      activeChipsEl.addEventListener('click', (event) => {
        const chipBtn =
          event.target instanceof Element ? event.target.closest('[data-clear-chip]') : null;
        if (!chipBtn) return;

        const key = chipBtn.getAttribute('data-clear-chip');
        if (key === 'category') filterState.category = 'all';
        if (key === 'search') filterState.search = '';
        if (key === 'minPrice') filterState.minPrice = 0;
        if (key === 'maxPrice') filterState.maxPrice = 25000;
        if (key === 'minRating') filterState.minRating = 0;
        if (key === 'freeShip') filterState.freeShip = false;
        if (key === 'ecoCert') filterState.ecoCert = false;

        syncFilterControlsUI();
        renderProducts();
      });
    }

    if (productGrid) {
      productGrid.addEventListener('click', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (!target) return;

        const favBtn = target.closest('[data-toggle-fav]');
        if (favBtn) {
          toggleFavorite(favBtn.getAttribute('data-toggle-fav') || '');
          return;
        }

        const detailBtn = target.closest('[data-open-product-detail]');
        if (detailBtn) {
          openProductDetailModal(detailBtn.getAttribute('data-open-product-detail') || '');
          return;
        }

        const addBtn = target.closest('[data-add-to-cart]');
        if (addBtn) {
          addToCart(addBtn.getAttribute('data-add-to-cart') || '', 1);
        }
      });
    }

    if (favItemsList) {
      favItemsList.addEventListener('click', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (!target) return;

        const addBtn = target.closest('[data-fav-add-cart]');
        if (addBtn) {
          addToCart(addBtn.getAttribute('data-fav-add-cart') || '', 1);
          return;
        }

        const remBtn = target.closest('[data-fav-remove]');
        if (remBtn) {
          toggleFavorite(remBtn.getAttribute('data-fav-remove') || '');
        }
      });
    }

    if (cartItemsList) {
      cartItemsList.addEventListener('click', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (!target) return;

        const decBtn = target.closest('[data-cart-dec]');
        if (decBtn) {
          updateCartQty(decBtn.getAttribute('data-cart-dec') || '', -1);
          return;
        }

        const incBtn = target.closest('[data-cart-inc]');
        if (incBtn) {
          updateCartQty(incBtn.getAttribute('data-cart-inc') || '', 1);
          return;
        }

        const remBtn = target.closest('[data-cart-remove]');
        if (remBtn) {
          removeFromCart(remBtn.getAttribute('data-cart-remove') || '');
        }
      });
    }

    if (copyCouponBtn) {
      copyCouponBtn.addEventListener('click', () => {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(COUPON_CODE).catch(() => {});
        }
        copyCouponBtn.innerHTML = '<i class="bi bi-check2 me-1" aria-hidden="true"></i>Kopyalandı';
        window.setTimeout(() => {
          copyCouponBtn.innerHTML = '<i class="bi bi-clipboard me-1" aria-hidden="true"></i>Kopyala';
        }, 2000);
        showStoreToast(`İndirim kodu ${COUPON_CODE} kopyalandı! Sepette %15 indirim kazanın.`, 'success');
      });
    }

    function applyCouponCode() {
      const code = cartCouponInput ? cartCouponInput.value.trim().toUpperCase() : '';
      if (!code) {
        activeCoupon = '';
        persistCoupon();
        if (couponFeedback) {
          couponFeedback.className = 'small mt-1 text-body-secondary';
          couponFeedback.textContent = '';
        }
        renderCart();
        return;
      }

      if (code === COUPON_CODE) {
        activeCoupon = COUPON_CODE;
        persistCoupon();
        renderCart();
        showStoreToast(`${COUPON_CODE} kodu uygulandı: %15 indirim aktif!`, 'success');
      } else {
        if (couponFeedback) {
          couponFeedback.className = 'small mt-1 text-danger fw-semibold';
          couponFeedback.textContent = `Geçersiz kupon kodu. Geçerli kod: ${COUPON_CODE}`;
        }
      }
    }

    if (applyCouponBtn) {
      applyCouponBtn.addEventListener('click', applyCouponCode);
    }
    if (cartCouponInput) {
      cartCouponInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          applyCouponCode();
        }
      });
    }

    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        cart = [];
        activeCoupon = '';
        if (cartCouponInput) cartCouponInput.value = '';
        if (couponFeedback) couponFeedback.textContent = '';
        persistCart();
        persistCoupon();
        renderCart();
        showStoreToast('Sepetiniz temizlendi.', 'info');
      });
    }

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
          showStoreToast('Sipariş vermek için önce sepetinize ürün ekleyin.', 'warning');
          return;
        }

        const cartOffcanvasEl = byId('cartOffcanvas');
        if (
          cartOffcanvasEl &&
          cartOffcanvasEl.classList.contains('show') &&
          window.bootstrap &&
          typeof window.bootstrap.Offcanvas === 'function'
        ) {
          cartOffcanvasEl.addEventListener(
            'hidden.bs.offcanvas',
            () => openCheckoutModal('cart'),
            { once: true }
          );
          window.bootstrap.Offcanvas.getOrCreateInstance(cartOffcanvasEl).hide();
        } else {
          openCheckoutModal('cart');
        }
      });
    }

    // Modal Quantity & Add to Cart
    function clampModalQty() {
      if (!modalQtyInput) return 1;
      const val = Math.min(50, Math.max(1, Math.round(Number(modalQtyInput.value) || 1)));
      modalQtyInput.value = String(val);
      return val;
    }

    if (modalQtyMinus) {
      modalQtyMinus.addEventListener('click', () => {
        if (!modalQtyInput) return;
        modalQtyInput.value = String(Math.max(1, clampModalQty() - 1));
      });
    }

    if (modalQtyPlus) {
      modalQtyPlus.addEventListener('click', () => {
        if (!modalQtyInput) return;
        modalQtyInput.value = String(Math.min(50, clampModalQty() + 1));
      });
    }

    if (modalQtyInput) {
      modalQtyInput.addEventListener('change', clampModalQty);
    }

    if (modalAddToCartBtn) {
      modalAddToCartBtn.addEventListener('click', () => {
        if (!activeModalProductId) return;
        const qty = clampModalQty();
        addToCart(activeModalProductId, qty);

        if (productModalEl && window.bootstrap && typeof window.bootstrap.Modal === 'function') {
          window.bootstrap.Modal.getOrCreateInstance(productModalEl).hide();
        }
      });
    }

    // B2B Institutional Quote Buttons
    document.querySelectorAll('[data-request-quote]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pkgName = btn.getAttribute('data-request-quote') || 'Kurumsal Paket';
        const pkgPrice = btn.getAttribute('data-quote-price') || '';
        openCheckoutModal('quote', pkgName, pkgPrice);
      });
    });

    // Checkout Form Validation & Submit
    if (checkoutForm) {
      const TURKISH_VOWEL_REGEX = /[aeıioöuüAEIİOÖUÜ]/;
      const REPEATED_CHAR_REGEX = /(.)\1{2,}/i;
      const MASH_SUBSTRINGS = [
        'qwerty',
        'asdf',
        'zxcv',
        'sdfg',
        'fghj',
        'ghjk',
        'hjkl',
        'qazw',
        'wsxc',
        'qwe',
        'zxc',
        'qaz',
        'wsx'
      ];
      const MASH_EXACT_TOKENS = new Set([
        'asd',
        'sdf',
        'dfg',
        'fgh',
        'ghj',
        'hjk',
        'jkl',
        'bnm',
        'vbn',
        'cvb',
        'tyu',
        'yui',
        'uio'
      ]);
      const PLACEHOLDER_FULL_NAMES = new Set([
        'test test',
        'deneme deneme',
        'ad soyad',
        'isim soyisim',
        'abc def',
        'admin user',
        'aaa bbb',
        'user user',
        'ornek isim'
      ]);
      const PLACEHOLDER_WORDS = new Set([
        'test',
        'deneme',
        'admin',
        'user',
        'asdf',
        'qwerty',
        'qwe',
        'zxc'
      ]);
      const FAKE_EMAIL_ADDRESSES = new Set([
        'test@test.com',
        'deneme@deneme.com',
        'example@example.com',
        'asdf@asdf.com',
        'admin@admin.com',
        'user@user.com',
        'abc@abc.com'
      ]);
      const FAKE_EMAIL_DOMAINS = new Set(['test', 'deneme', 'example', 'asdf', 'qwerty', 'fake']);

      function toTrLower(text) {
        return String(text || '')
          .replace(/İ/g, 'i')
          .replace(/I/g, 'ı')
          .toLocaleLowerCase('tr-TR');
      }

      function isKeyboardMash(token) {
        const lower = toTrLower(token).replace(/[^a-zçğıöşü]/g, '');
        if (!lower) return false;
        if (MASH_EXACT_TOKENS.has(lower)) return true;
        return MASH_SUBSTRINGS.some((frag) => lower.includes(frag));
      }

      function hasLowUniqueRatio(word) {
        const letters = toTrLower(word).replace(/[^a-zçğıöşü]/g, '');
        if (letters.length < 5) return false;
        return new Set(letters).size / letters.length < 0.42;
      }

      function validateRealisticName(rawValue) {
        const cleaned = String(rawValue || '').trim().replace(/\s+/g, ' ');
        if (!cleaned) {
          return { valid: false, message: 'Lütfen adınızı ve soyadınızı girin.' };
        }
        if (!/^[A-Za-zÇĞİÖŞÜçğıöşü\s'-]+$/.test(cleaned)) {
          return {
            valid: false,
            message: 'Ad ve soyad yalnızca harflerden oluşmalıdır; rakam veya özel sembol kullanmayın.'
          };
        }

        const words = cleaned.split(' ').filter(Boolean);
        if (words.length < 2) {
          return {
            valid: false,
            message: 'Lütfen hem adınızı hem de soyadınızı (en az 2 kelime) girin.'
          };
        }

        if (PLACEHOLDER_FULL_NAMES.has(toTrLower(cleaned))) {
          return {
            valid: false,
            message: 'Lütfen deneme veya yer tutucu ifadeler yerine gerçek adınızı ve soyadınızı girin.'
          };
        }

        for (let i = 0; i < words.length; i += 1) {
          const lettersOnly = words[i].replace(/['-]/g, '');
          const lowerWord = toTrLower(lettersOnly);
          if (lettersOnly.length < 2) {
            return {
              valid: false,
              message: 'Ad ve soyad kelimelerinin her biri en az 2 harften oluşmalıdır.'
            };
          }
          if (PLACEHOLDER_WORDS.has(lowerWord)) {
            return {
              valid: false,
              message: 'Lütfen deneme ifadeleri yerine geçerli bir ad ve soyad girin.'
            };
          }
          if (REPEATED_CHAR_REGEX.test(lowerWord)) {
            return {
              valid: false,
              message: 'Ad veya soyad içinde art arda tekrarlanan anlamsız harfler kullanılamaz.'
            };
          }
          if (isKeyboardMash(lowerWord)) {
            return {
              valid: false,
              message: 'Lütfen klavye dizilimi yerine gerçek adınızı ve soyadınızı yazın.'
            };
          }
          if (!TURKISH_VOWEL_REGEX.test(lettersOnly)) {
            return {
              valid: false,
              message: 'Ad ve soyad kelimeleri okunabilir olmalı (sesli harf içermelidir).'
            };
          }
          if (hasLowUniqueRatio(lettersOnly)) {
            return {
              valid: false,
              message: 'Lütfen tekrarlı harf kalıpları yerine gerçek adınızı ve soyadınızı girin.'
            };
          }
        }

        return { valid: true, message: '' };
      }

      function validateRealisticEmail(rawValue) {
        const cleaned = toTrLower(String(rawValue || '').trim());
        if (!cleaned) {
          return { valid: false, message: 'Lütfen e-posta adresinizi girin.' };
        }
        if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(cleaned)) {
          return {
            valid: false,
            message: 'Lütfen geçerli bir e-posta adresi girin (örn. zeynep.karaca@kurum.edu.tr).'
          };
        }

        const [localPart, domainPart] = cleaned.split('@');
        const domainParts = (domainPart || '').split('.');
        const domainLabel = domainParts[0] || '';

        if (localPart.length < 2 || domainLabel.length < 2) {
          return {
            valid: false,
            message: 'Lütfen çok kısa olmayan, geçerli ve gerçek bir e-posta adresi girin.'
          };
        }
        if (FAKE_EMAIL_ADDRESSES.has(cleaned) || FAKE_EMAIL_DOMAINS.has(domainLabel)) {
          return {
            valid: false,
            message: 'Lütfen test veya deneme amaçlı olmayan gerçek bir e-posta adresi girin.'
          };
        }
        if (REPEATED_CHAR_REGEX.test(localPart) || REPEATED_CHAR_REGEX.test(domainLabel)) {
          return {
            valid: false,
            message: 'E-posta adresiniz art arda tekrarlanan anlamsız karakterler içeremez.'
          };
        }
        if (isKeyboardMash(localPart) || isKeyboardMash(domainLabel)) {
          return {
            valid: false,
            message: 'Lütfen klavye dizilimi yerine gerçek bir e-posta adresi girin.'
          };
        }

        const localLetters = localPart.replace(/[^a-zçğıöşü]/g, '');
        if (localLetters.length >= 4 && !TURKISH_VOWEL_REGEX.test(localLetters)) {
          return {
            valid: false,
            message: 'Lütfen geçerli ve okunabilir bir e-posta kullanıcı adı girin.'
          };
        }

        return { valid: true, message: '' };
      }

      function validateMeaningfulText(rawValue, options = {}) {
        const {
          minLength = 12,
          minWords = 2,
          optional = false,
          fieldLabel = 'Adres'
        } = options;

        const cleaned = String(rawValue || '').trim().replace(/\s+/g, ' ');
        if (optional && cleaned.length === 0) {
          return { valid: true, isEmptyOptional: true, message: '' };
        }
        if (REPEATED_CHAR_REGEX.test(cleaned)) {
          return {
            valid: false,
            message: `${fieldLabel} alanında art arda tekrarlanan anlamsız karakterler kullanılamaz.`
          };
        }
        if (cleaned.length < minLength) {
          return {
            valid: false,
            message: `Lütfen ${fieldLabel.toLowerCase()} alanına en az ${minLength} karakterlik anlamlı bir bilgi yazın.`
          };
        }

        const tokens = cleaned.split(' ').filter(Boolean);
        let validWordCount = 0;

        for (let i = 0; i < tokens.length; i += 1) {
          const lettersOnly = tokens[i].replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g, '');
          if (!lettersOnly) continue;

          const lowerWord = toTrLower(lettersOnly);
          if (isKeyboardMash(lowerWord) || hasLowUniqueRatio(lowerWord)) {
            return {
              valid: false,
              message: `${fieldLabel} alanında klavye dizilimi veya anlamsız harf kalıpları kullanılamaz.`
            };
          }
          if (lettersOnly.length >= 4 && !TURKISH_VOWEL_REGEX.test(lettersOnly)) {
            return {
              valid: false,
              message: `${fieldLabel} alanındaki kelimeler okunabilir sözcüklerden oluşmalıdır.`
            };
          }
          if (
            lettersOnly.length >= 2 &&
            TURKISH_VOWEL_REGEX.test(lettersOnly) &&
            !PLACEHOLDER_WORDS.has(lowerWord)
          ) {
            validWordCount += 1;
          }
        }

        if (validWordCount < minWords) {
          return {
            valid: false,
            message: `Lütfen ${fieldLabel.toLowerCase()} alanında en az ${minWords} anlamlı kelime kullanın.`
          };
        }

        return { valid: true, message: '' };
      }

      function ensureFeedbackEl(field) {
        if (!field || !field.parentElement) return null;
        let feedback = field.parentElement.querySelector('.invalid-feedback');
        if (!feedback) {
          feedback = document.createElement('div');
          feedback.className = 'invalid-feedback';
          field.parentElement.appendChild(feedback);
        }
        return feedback;
      }

      function setValidity(field, valid, errorMessage = '', neutralWhenEmpty = false) {
        if (!field) return valid;
        if (neutralWhenEmpty) {
          field.classList.remove('is-invalid', 'is-valid');
          field.removeAttribute('aria-invalid');
          return true;
        }

        field.classList.toggle('is-invalid', !valid);
        field.classList.toggle('is-valid', valid);
        field.setAttribute('aria-invalid', String(!valid));

        if (!valid && errorMessage) {
          const feedback = ensureFeedbackEl(field);
          if (feedback) {
            feedback.textContent = errorMessage;
          }
        }
        return valid;
      }

      function validateCheckout() {
        const nameRes = validateRealisticName(checkoutNameInput ? checkoutNameInput.value : '');
        const companyRes = validateMeaningfulText(
          checkoutCompanyInput ? checkoutCompanyInput.value : '',
          {
            minLength: 2,
            minWords: 1,
            optional: true,
            fieldLabel: 'Kurum / Okul adı'
          }
        );
        const emailRes = validateRealisticEmail(checkoutEmailInput ? checkoutEmailInput.value : '');
        const addrRes = validateMeaningfulText(
          checkoutAddressInput ? checkoutAddressInput.value : '',
          {
            minLength: 12,
            minWords: 2,
            fieldLabel: 'Teslimat adresi'
          }
        );
        const payValue = checkoutPaymentSelect ? checkoutPaymentSelect.value.trim() : '';

        const nameOk = setValidity(checkoutNameInput, nameRes.valid, nameRes.message);
        const companyOk = setValidity(
          checkoutCompanyInput,
          companyRes.valid,
          companyRes.message,
          Boolean(companyRes.isEmptyOptional)
        );
        const emailOk = setValidity(checkoutEmailInput, emailRes.valid, emailRes.message);
        const addrOk = setValidity(checkoutAddressInput, addrRes.valid, addrRes.message);
        const payOk = setValidity(
          checkoutPaymentSelect,
          payValue !== '',
          'Lütfen bir ödeme veya teklif yöntemi seçin.'
        );
        return nameOk && companyOk && emailOk && addrOk && payOk;
      }

      [
        checkoutNameInput,
        checkoutCompanyInput,
        checkoutEmailInput,
        checkoutAddressInput,
        checkoutPaymentSelect
      ].forEach((field) => {
        if (!field) return;
        const ev = field.tagName === 'SELECT' ? 'change' : 'input';
        field.addEventListener(ev, () => {
          field.classList.remove('is-invalid', 'is-valid');
          field.removeAttribute('aria-invalid');
        });
      });

      checkoutForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!validateCheckout()) {
          const firstInvalid = checkoutForm.querySelector('.is-invalid');
          if (firstInvalid && typeof firstInvalid.focus === 'function') {
            firstInvalid.focus();
          }
          return;
        }

        const customerName = checkoutNameInput
          ? checkoutNameInput.value.trim().replace(/\s+/g, ' ')
          : '';

        if (checkoutContext.mode === 'cart') {
          cart = [];
          activeCoupon = '';
          if (cartCouponInput) cartCouponInput.value = '';
          if (couponFeedback) couponFeedback.textContent = '';
          persistCart();
          persistCoupon();
          renderCart();
        }

        checkoutForm.reset();
        [
          checkoutNameInput,
          checkoutCompanyInput,
          checkoutEmailInput,
          checkoutAddressInput,
          checkoutPaymentSelect
        ].forEach((field) => {
          if (!field) return;
          field.classList.remove('is-valid', 'is-invalid');
          field.removeAttribute('aria-invalid');
        });

        if (checkoutModalEl && window.bootstrap && typeof window.bootstrap.Modal === 'function') {
          window.bootstrap.Modal.getOrCreateInstance(checkoutModalEl).hide();
        }

        const msg =
          checkoutContext.mode === 'quote'
            ? `Teşekkürler ${customerName}! "${checkoutContext.quotePackage}" için kurumsal teklif talebiniz alındı.`
            : `Teşekkürler ${customerName}! DoğaBilge AI A.Ş. siparişiniz başarıyla alındı.`;
        showStoreToast(msg, 'success');
      });
    }

    syncFilterControlsUI();
    renderProducts(false);
    renderFavorites();
    renderCart();
  }

  /* -------------------------------------------------------------------------
   * 4. Store Scroll-Reveal & Card Spotlight Motion
   * ---------------------------------------------------------------------- */
  function initStoreMotion() {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && typeof window.IntersectionObserver === 'function') {
      const targets = [];
      ['.store-trust-badge', '.store-b2b-card', '.store-filter-sidebar'].forEach((selector) => {
        document.querySelectorAll(selector).forEach((el) => {
          if (!targets.includes(el)) targets.push(el);
        });
      });

      if (targets.length > 0) {
        const revealEl = (el) => {
          if (el && !el.classList.contains('is-revealed')) {
            el.classList.add('is-revealed');
          }
        };

        const revealInViewport = () => {
          const vh = window.innerHeight || document.documentElement.clientHeight || 900;
          const atBottom =
            window.innerHeight + (window.scrollY || window.pageYOffset || 0) >=
            document.documentElement.scrollHeight - 40;
          targets.forEach((el) => {
            if (el.classList.contains('is-revealed')) return;
            const rect = el.getBoundingClientRect();
            if (atBottom || rect.top <= vh + 40) {
              revealEl(el);
            }
          });
        };

        targets.forEach((el, idx) => {
          el.classList.add('reveal-ready');
          el.style.transitionDelay = `${(idx % 4) * 55}ms`;
        });

        const observer = new window.IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                revealEl(entry.target);
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.06, rootMargin: '0px 0px -16px 0px' }
        );

        targets.forEach((el) => observer.observe(el));
        revealInViewport();
        window.addEventListener('scroll', revealInViewport, { passive: true });
        window.setTimeout(() => targets.forEach(revealEl), 2200);
      }
    }

    const isPointerFine =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: fine)').matches;
    const grid = byId('storeProductGrid');
    if (!prefersReduced && isPointerFine && grid) {
      grid.addEventListener('pointermove', (event) => {
        const card =
          event.target instanceof Element ? event.target.closest('.store-product-card') : null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${Math.round(event.clientX - rect.left)}px`);
        card.style.setProperty('--my', `${Math.round(event.clientY - rect.top)}px`);
      });
    }
  }

  function bootstrapStore() {
    initStoreTheme();
    initStoreScrollAndNav();
    initStoreApp();
    initStoreMotion();
  }

  if (document.readyState === 'complete') {
    bootstrapStore();
  } else {
    document.addEventListener('DOMContentLoaded', bootstrapStore);
  }
})();
