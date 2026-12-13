/**
 * DoğaBilge AI — Interactive Application Logic
 * Modular, null-safe vanilla JavaScript for theme switching, navigation,
 * animated impact counters, ecosystem simulator, project filtering/modal,
 * interactive quiz, and contact form validation with Bootstrap 5 Toast.
 */
(() => {
  'use strict';

  const THEME_STORAGE_KEY = 'dogabilge-theme';

  const SIMULATOR_DEFAULTS = {
    forest: 50,
    edu: 50,
    water: 50
  };

  const SIMULATOR_PRESETS = {
    dengeli: { forest: 50, edu: 50, water: 50 },
    yesil: { forest: 85, edu: 45, water: 80 },
    egitim: { forest: 45, edu: 90, water: 55 }
  };

  const LOCATION_DATA = {
    merkez: {
      badge: 'Ankara • Ar-Ge Merkezi',
      badgeClass: 'text-bg-success',
      title: 'Merkez Ofis & Ar-Ge Laboratuvarı',
      coords: '39.8917° K, 32.7756° D',
      address: 'ODTÜ Teknokent Gümüş Blok, Çankaya / Ankara',
      hours: 'Hafta içi 09:00 – 18:00 • Okul ve öğretmen demo ziyaretleri: Çarşamba & Cuma 10:00 – 16:00',
      mapUrl: 'https://www.openstreetmap.org/?mlat=39.8917&mlon=32.7756#map=15/39.8917/32.7756'
    },
    fabrika: {
      badge: 'Eskişehir • Yeşil Fabrika',
      badgeClass: 'text-bg-warning',
      title: 'Güneş Enerjili Üretim Fabrikası',
      coords: '39.7445° K, 30.6184° D',
      address: 'Eskişehir Organize Sanayi Bölgesi 22. Cadde No: 14, Odunpazarı / Eskişehir',
      hours: 'Pazartesi – Cumartesi 08:30 – 17:30 • Öğrenci teknik gezileri: Perşembe öğleden sonra randevulu',
      mapUrl: 'https://www.openstreetmap.org/?mlat=39.7445&mlon=30.6184#map=15/39.7445/30.6184'
    }
  };

  const PROJECT_DETAILS = {
    'orman-gozcusu': {
      title: 'Orman Gözcüsü Akustik YZ',
      category: 'Doğa Koruma',
      badgeClass: 'text-bg-success',
      body:
        'Ağaç gövdelerine zarar vermeden sabitlenen güneş enerjili akustik kutular, sesi ağacın üzerinde küçük bir TinyML modeliyle dinler. Yalnızca motorlu testere veya erken yangın çıtırtısı yakalandığında LoRaWAN üzerinden ekibe konum ve ses uyarısı gönderir.',
      impact:
        'Pilot bölgedeki 42.000 hektarlık ormanda müdahale süresi ortalama 18 dakikaya indi; yanlış alarm oranı %2,4’te kaldı.'
    },
    'ekosinif-adaptif': {
      title: 'EkoSınıf Adaptif Öğrenme',
      category: 'Akıllı Eğitim',
      badgeClass: 'text-bg-warning',
      body:
        'İlkokuldan liseye kadar öğrencinin sınıf düzeyine ve yaşadığı ilin iklim koşullarına göre uyarlanan ekoloji ve veri bilimi dersleri sunar. İnternetsiz köy okulları da yerel kurulum paketiyle tüm etkinlikleri çalıştırabilir.',
      impact:
        '280 pilot okulda 42.600 öğrenciye ulaşıldı; dönem sonu değerlendirmelerinde kavrama puanı ortalama 2,8 kat arttı.'
    },
    'suizi-akilli': {
      title: 'Suİzi Akıllı Tarım ve Sulama',
      category: 'Yapay Zeka & Veri',
      badgeClass: 'text-bg-info',
      body:
        'Kök bölgesindeki nem sensörlerinden gelen okumaları buharlaşma verisi ve 7 günlük hava tahminiyle birleştirir. Yağmur beklenen günlerde damla sulamayı otomatik erteleyerek gereksiz su harcanmasını önler.',
      impact:
        'Pilot fidanlıklarda yıllık sulama suyundan %41 tasarruf sağlandı, genç fidan tutma oranı %93’e çıktı.'
    },
    'biyokalkan-harita': {
      title: 'BiyoKalkan Biyoçeşitlilik Haritası',
      category: 'Doğa Koruma',
      badgeClass: 'text-bg-success',
      body:
        'Öğrencilerin ve doğa yürüyüşçülerinin çektiği bitki ve tozlayıcı böcek fotoğraflarını tür düzeyinde tanımlayıp haritaya işler. Nadir türlerin mevsimsel geçiş rotaları bu sayede kolayca izlenir.',
      impact:
        '14 havzada 19.400 doğrulanmış tür kaydı toplandı ve 6 yerel koruma alanı için yeni tozlayıcı şeritleri oluşturuldu.'
    },
    'yesilkampus-lab': {
      title: 'YeşilKampüs İklim Simülasyon Labı',
      category: 'Akıllı Eğitim',
      badgeClass: 'text-bg-warning',
      body:
        'Okulların kendi elektrik, su, ısınma ve geri dönüşüm verilerini sanal bir okul ikizi üzerinde test etmesini sağlar. Öğrenci kulüpleri hangi değişikliğin ne kadar tasarruf getirdiğini ölçüp okul yönetimine somut plan sunar.',
      impact:
        'Katılan kampüslerde ilk dönemde ortalama %27 elektrik tasarrufu ve %46 daha iyi atık ayrıştırma yakalandı.'
    },
    'karbonpusula-veri': {
      title: 'KarbonPusula Yeşil Veri Merkezi',
      category: 'Yapay Zeka & Veri',
      badgeClass: 'text-bg-info',
      body:
        'Ağır yapay zeka eğitimlerini hemen çalıştırmak yerine, elektrik şebekesinde güneş ve rüzgar santrallerinin en yüksek üretim yaptığı saatlere otomatik olarak kaydırır.',
      impact:
        'Model eğitimlerinin karbon yoğunluğu %54 düştü ve toplamda 18.900 ton CO₂ salımının önüne geçildi.'
    },
    'canli-demo': {
      title: 'DoğaBilge AI — Canlı Sistem Demosu',
      category: 'Canlı Demo Rehberi',
      badgeClass: 'text-bg-success',
      body:
        'Bu sayfada üç parçayı doğrudan deneyebilirsiniz: Simülatör bölümünden orman, eğitim ve su bütçe paylarını kaydırarak etkiyi ölçün; Projeler alanından saha modüllerini inceleyin; Bilgi Yarışması ile doğa ve yeşil yapay zeka bilginizi test edin.',
      impact:
        'Tüm saha düğümleri Eskişehir fabrikamızda güneş enerjisiyle üretilir ve açık eğitim verisi standartlarıyla çalışır.'
    }
  };

  const QUIZ_QUESTIONS = [
    {
      question: 'Ormanlarda yangın ve izinsiz kesim tespiti için uç cihazlarda TinyML kullanmanın en temel çevre avantajı nedir?',
      options: [
        'Sürekli yüksek bant genişliğiyle buluta ham video aktararak enerji tüketimini artırmak',
        'Sesi yerel olarak işleyip yalnızca uyarı anında veri göndererek enerji ve karbon ayak izini azaltmak',
        'Yalnızca gündüz saatlerinde çalışarak gece korumasını devre dışı bırakmak',
        'Sensörleri dizel jeneratörlerle kesintisiz çalıştırmak'
      ],
      correctIndex: 1,
      explanation: 'Sesi doğrudan ağacın üzerindeki sensörde işlemek gereksiz veri trafiğini ve pil/enerji harcamasını büyük ölçüde azaltır.'
    },
    {
      question: 'Akıllı sulama sistemlerinde toprak nemi sensörleri ile hava tahminini birleştirmek ne sağlar?',
      options: [
        'Yağmur öncesi gereksiz sulamayı önleyerek ciddi su ve enerji tasarrufu sağlar',
        'Bitkilerin tüm yıl boyunca sabit miktarda su almasını zorunlu kılar',
        'Topraktaki mineral ölçümünü tamamen ortadan kaldırır',
        'Yalnızca seralarda kullanılabilir, açık fidanlıklarda çalışmaz'
      ],
      correctIndex: 0,
      explanation: 'Yağmur ve buharlaşma tahminini hesaba katınca fidanlıklar yalnızca gerçekten susuz kaldığında sulanır; su tüketimi %40’a kadar düşer.'
    },
    {
      question: 'Adaptif çevre eğitimi modüllerinde yerel ekosistem verilerinin kullanılması öğrencilere nasıl katkı sunar?',
      options: [
        'Sadece ezbere dayalı teorik sınav puanlarını artırır',
        'Öğrencilerin kendi bölgelerindeki gerçek çevre sorunlarını analiz edip çözüm üretmesini sağlar',
        'Öğretmenlerin sınıf içi rehberliğini tamamen gereksiz hale getirir',
        'Yalnızca üniversite düzeyindeki araştırmacılara hitap eder'
      ],
      correctIndex: 1,
      explanation: 'Öğrenciler kendi ilçelerindeki yağış veya ağaç verisiyle çalıştığında dersler soyut teoriden çıkıp gerçek hayat projesine dönüşür.'
    },
    {
      question: 'Karbon-duyarlı (carbon-aware) yapay zeka eğitim zamanlaması ne anlama gelir?',
      options: [
        'Ağır model eğitimlerini yenilenebilir enerji üretiminin yüksek olduğu saatlere kaydırmak',
        'Modelleri yalnızca fosil yakıtlı santrallerin yoğun çalıştığı gece saatlerinde eğitmek',
        'Eğitim veri setlerinden tüm iklim verilerini silmek',
        'Model doğruluğunu artırmak için sunucu soğutmasını kapatmak'
      ],
      correctIndex: 0,
      explanation: 'Güneş ve rüzgar üretiminin bol olduğu saatleri beklemek, aynı yapay zeka eğitimini çok daha temiz elektrikle tamamlamayı sağlar.'
    },
    {
      question: 'İnternet erişimi sınırlı bir köy okulunun DoğaBilge AI eğitim paketlerinden faydalanabilmesi için en doğru mimari hangisidir?',
      options: [
        'Kesintisiz 4K canlı bulut bağlantısı gerektiren merkezi sistem',
        'Yerel sensörlerle Bluetooth/LoRa üzerinden eşleşen çevrimdışı ders ve simülasyon paketleri',
        'Yalnızca yüksek maliyetli veri merkezi GPU’larıyla çalışan uygulamalar',
        'Sadece basılı ansiklopedilere dayalı statik içerikler'
      ],
      correctIndex: 1,
      explanation: 'Çevrimdışı çalışan yerel paketler sayesinde internet bağlantısı zayıf okullar da sensör verileriyle deney yapabilir.'
    }
  ];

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
      // Ignore storage failures (e.g., private browsing or restricted storage)
    }
  }

  function formatTurkishNumber(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return '0';
    return num.toLocaleString('tr-TR');
  }

  function triggerAnimationClass(el, className, delayMs = 0) {
    if (!el) return;
    el.classList.remove(className);
    if (delayMs > 0) {
      el.style.animationDelay = `${delayMs}ms`;
    } else {
      el.style.removeProperty('animation-delay');
    }
    void el.offsetWidth;
    el.classList.add(className);
  }

  function getStickyNavbarHeight() {
    const navbar = byId('mainNavbar');
    return navbar ? navbar.offsetHeight : 0;
  }

  function smoothScrollToTarget(targetEl) {
    if (!targetEl) return;
    const navOffset = getStickyNavbarHeight() + 12;
    const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - navOffset;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }

  function closeMobileNavbar() {
    const navbarCollapse = byId('navbarNav');
    if (!navbarCollapse || !navbarCollapse.classList.contains('show')) return;

    if (window.bootstrap && typeof window.bootstrap.Collapse === 'function') {
      const instance = window.bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false });
      if (instance && typeof instance.hide === 'function') {
        instance.hide();
        return;
      }
    }
    navbarCollapse.classList.remove('show');
  }

  /* -------------------------------------------------------------------------
   * 1. Theme Toggle
   * ---------------------------------------------------------------------- */
  function initThemeToggle() {
    const htmlEl = document.documentElement;
    const toggleBtn = byId('themeToggleBtn');

    function applyTheme(theme) {
      const isDark = theme === 'dark';
      htmlEl.classList.toggle('dark', isDark);
      htmlEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
      htmlEl.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');

      if (!toggleBtn) return;

      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Aydınlık moda geç' : 'Gece moduna geç'
      );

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

    const savedTheme = safeStorageGet(THEME_STORAGE_KEY);
    const initialTheme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
    applyTheme(initialTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const nextTheme = htmlEl.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(nextTheme);
        safeStorageSet(THEME_STORAGE_KEY, nextTheme);
      });
    }

    window.addEventListener('pageshow', () => {
      const latest = safeStorageGet(THEME_STORAGE_KEY);
      if (latest === 'dark' || latest === 'light') {
        applyTheme(latest);
      }
    });

    window.addEventListener('storage', (event) => {
      if (event.key === THEME_STORAGE_KEY && (event.newValue === 'dark' || event.newValue === 'light')) {
        applyTheme(event.newValue);
      }
    });
  }

  /* -------------------------------------------------------------------------
   * 2. Navigation, Smooth Scroll & Back-to-Top
   * ---------------------------------------------------------------------- */
  function initNavigationAndScroll() {
    const navbarCollapse = byId('navbarNav');
    const navLinks = navbarCollapse
      ? Array.from(navbarCollapse.querySelectorAll('.nav-link[href^="#"]'))
      : [];
    const backToTopBtn = byId('backToTopBtn');

    // Normalize clean Amplify URLs (e.g. "/" or "/index") for consistent nav state
    const normalizedPathname = (window.location && window.location.pathname ? window.location.pathname : '/')
      .replace(/\/+$/, '')
      .replace(/\.html$/i, '') || '/';
    if (navbarCollapse && (normalizedPathname === '/' || normalizedPathname === '/index')) {
      navbarCollapse.querySelectorAll('.nav-link[href="./index.html"]').forEach((link) => {
        link.classList.add('active');
      });
    }

    // Smooth scrolling for all in-page anchor links
    document.addEventListener('click', (event) => {
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetId = href.slice(1);
      const targetEl = byId(targetId);
      if (!targetEl) return;

      event.preventDefault();

      const parentModal = anchor.closest('.modal');
      if (
        window.bootstrap &&
        typeof window.bootstrap.Modal === 'function' &&
        parentModal &&
        anchor.hasAttribute('data-bs-dismiss')
      ) {
        const modalInstance = window.bootstrap.Modal.getOrCreateInstance(parentModal);
        const isModalActive =
          parentModal.classList.contains('show') || Boolean(modalInstance && modalInstance._isTransitioning);

        if (isModalActive) {
          parentModal.addEventListener(
            'hidden.bs.modal',
            () => smoothScrollToTarget(targetEl),
            { once: true }
          );
          if (modalInstance && typeof modalInstance.hide === 'function') {
            if (modalInstance._isTransitioning) {
              parentModal.addEventListener(
                'shown.bs.modal',
                () => modalInstance.hide(),
                { once: true }
              );
            } else {
              modalInstance.hide();
            }
          }
          return;
        }
      }

      smoothScrollToTarget(targetEl);

      if (navbarCollapse && navbarCollapse.contains(anchor)) {
        closeMobileNavbar();
      }
    });

    const sectionEntries = navLinks
      .map((link) => {
        const href = link.getAttribute('href') || '';
        const target = href.startsWith('#') ? byId(href.slice(1)) : null;
        return target ? { link, target } : null;
      })
      .filter(Boolean);

    function updateScrollUI() {
      const scrollY = window.scrollY || window.pageYOffset || 0;

      // Back-to-top button visibility
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('d-none', scrollY <= 320);
      }

      // Active navigation link highlighting
      if (sectionEntries.length === 0) return;

      const navOffset = getStickyNavbarHeight() + 72;
      const scrollPos = scrollY + navOffset;
      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;

      let activeEntry = sectionEntries[0];
      if (atBottom) {
        activeEntry = sectionEntries[sectionEntries.length - 1];
      } else {
        for (let i = 0; i < sectionEntries.length; i += 1) {
          const entry = sectionEntries[i];
          if (entry.target.offsetTop <= scrollPos) {
            activeEntry = entry;
          }
        }
      }

      sectionEntries.forEach(({ link }) => {
        const isActive = link === activeEntry.link;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    let scrollTicking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          updateScrollUI();
          scrollTicking = false;
        });
      },
      { passive: true }
    );

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        const prefersReducedMotion =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      });
    }

    updateScrollUI();
  }

  /* -------------------------------------------------------------------------
   * 3. Animated Impact Counters
   * ---------------------------------------------------------------------- */
  function initImpactCounters() {
    const counters = Array.from(document.querySelectorAll('[data-counter-target]'));
    if (counters.length === 0) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateCounter(el) {
      if (!el || el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = Number(el.getAttribute('data-counter-target'));
      if (!Number.isFinite(target) || target < 0) return;

      if (prefersReducedMotion || typeof window.requestAnimationFrame !== 'function') {
        el.textContent = formatTurkishNumber(target);
        return;
      }

      const duration = 1400;
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(target * eased);
        el.textContent = formatTurkishNumber(currentValue);

        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = formatTurkishNumber(target);
        }
      }

      window.requestAnimationFrame(step);
    }

    if (typeof window.IntersectionObserver !== 'function') {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new window.IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((counterEl) => observer.observe(counterEl));
  }

  /* -------------------------------------------------------------------------
   * 4. YZ Ekosistem & Eğitim Simülatörü
   * ---------------------------------------------------------------------- */
  function initSimulator() {
    const forestSlider = byId('aiForestSlider');
    const eduSlider = byId('aiEduSlider');
    const waterSlider = byId('aiWaterSlider');

    const forestValueEl = byId('aiForestValue');
    const eduValueEl = byId('aiEduValue');
    const waterValueEl = byId('aiWaterValue');

    const ecoScoreEl = byId('simEcoScore');
    const eduScoreEl = byId('simEduScore');
    const co2SavedEl = byId('simCo2Saved');
    const balanceLabelEl = byId('simBalanceLabel');
    const progressBarEl = byId('simProgressBar');
    const insightTextEl = byId('simInsightText');

    const presetButtons = Array.from(document.querySelectorAll('[data-preset]'));
    const resetBtn = byId('resetSimBtn');

    const chartSvg = byId('simChartSvg');
    const chartGridEl = byId('simChartGrid');
    const chartBarsEl = byId('simChartBars');
    const chartCo2CurveEl = byId('simChartCo2Curve');
    const chartEcoAreaEl = byId('simEcoArea');
    const chartEcoLineEl = byId('simEcoLine');
    const chartEduLineEl = byId('simEduLine');
    const chartPointsEl = byId('simChartPoints');
    const chartCursorEl = byId('simChartCursor');
    const chartAxesEl = byId('simChartAxes');
    const chartTotalBadgeEl = byId('simChartTotalBadge');
    const chartCaptionEl = byId('simChartCaption');
    const chartReadoutEl = byId('simChartReadout');
    const chartDescEl = byId('simChartDesc');
    const formulaEcoEl = byId('simFormulaEco');
    const formulaEduEl = byId('simFormulaEdu');
    const formulaCo2El = byId('simFormulaCo2');

    if (!forestSlider || !eduSlider || !waterSlider) return;

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const CHART_T_MAX = 5;
    const CHART_SAMPLES = 90;
    const CHART_PAD_LEFT = 42;
    const CHART_PAD_RIGHT = 68;
    const CHART_PAD_TOP = 20;
    const CHART_PAD_BOTTOM = 38;
    const CHART_WIDTH = 520;
    const CHART_HEIGHT = 220;
    const CHART_PLOT_W = CHART_WIDTH - CHART_PAD_LEFT - CHART_PAD_RIGHT;
    const CHART_PLOT_H = CHART_HEIGHT - CHART_PAD_TOP - CHART_PAD_BOTTOM;
    const CHART_BASE_Y = CHART_PAD_TOP + CHART_PLOT_H;
    const MAX_CO2_PEAK = 42000;

    let currentEvalFn = null;
    let defaultReadoutText = '';

    function createSvgEl(tag, attrs = {}) {
      const node = document.createElementNS(SVG_NS, tag);
      Object.entries(attrs).forEach(([key, val]) => {
        node.setAttribute(key, String(val));
      });
      return node;
    }

    function tToX(t) {
      const clampedT = Math.min(CHART_T_MAX, Math.max(0, t));
      return CHART_PAD_LEFT + (clampedT / CHART_T_MAX) * CHART_PLOT_W;
    }

    function scoreToY(val) {
      const clamped = Math.min(100, Math.max(0, val));
      return CHART_BASE_Y - (clamped / 100) * CHART_PLOT_H;
    }

    function buildSampledPath(samples) {
      if (!samples || samples.length === 0) return '';
      return samples
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)},${pt.y.toFixed(2)}`)
        .join(' ');
    }

    function renderCrosshairAtT(tVal) {
      if (!chartCursorEl || !currentEvalFn) return;
      const t = Math.min(CHART_T_MAX, Math.max(0, tVal));
      const res = currentEvalFn(t);
      const x = tToX(t);
      const yEco = scoreToY(res.eco);
      const yEdu = scoreToY(res.edu);
      const yCo2 = scoreToY(res.co2Norm);

      chartCursorEl.innerHTML = '';
      chartCursorEl.appendChild(
        createSvgEl('line', {
          x1: x.toFixed(2),
          y1: CHART_PAD_TOP,
          x2: x.toFixed(2),
          y2: CHART_BASE_Y,
          class: 'sim-chart-cursor-line'
        })
      );

      [
        { y: yCo2, cls: 'sim-chart-cursor-dot--co2' },
        { y: yEdu, cls: 'sim-chart-cursor-dot--edu' },
        { y: yEco, cls: 'sim-chart-cursor-dot--eco' }
      ].forEach(({ y, cls }) => {
        chartCursorEl.appendChild(
          createSvgEl('circle', {
            cx: x.toFixed(2),
            cy: y.toFixed(2),
            r: 4.2,
            class: `sim-chart-cursor-dot ${cls}`
          })
        );
      });

      if (chartReadoutEl) {
        const tLabel = t.toFixed(2).replace('.', ',');
        const ecoLabel = res.eco.toFixed(1).replace('.', ',');
        const eduLabel = res.edu.toFixed(1).replace('.', ',');
        const co2Label = formatTurkishNumber(Math.round(res.co2Tons));
        chartReadoutEl.textContent = `t = ${tLabel} yıl → E(t) = ${ecoLabel}, G(t) = ${eduLabel}, C(t) = ${co2Label} t/yıl`;
      }
    }

    function clearCrosshair() {
      if (chartCursorEl) {
        chartCursorEl.innerHTML = '';
      }
      if (chartReadoutEl) {
        chartReadoutEl.textContent = defaultReadoutText;
      }
    }

    if (chartSvg) {
      const handlePointer = (event) => {
        if (!currentEvalFn) return;
        const rect = chartSvg.getBoundingClientRect();
        if (!rect || rect.width <= 0) return;
        const svgX = ((event.clientX - rect.left) / rect.width) * CHART_WIDTH;
        const clampedX = Math.min(CHART_PAD_LEFT + CHART_PLOT_W, Math.max(CHART_PAD_LEFT, svgX));
        const tVal = ((clampedX - CHART_PAD_LEFT) / CHART_PLOT_W) * CHART_T_MAX;
        renderCrosshairAtT(tVal);
      };

      chartSvg.addEventListener('pointermove', handlePointer);
      chartSvg.addEventListener('pointerdown', handlePointer);
      chartSvg.addEventListener('pointerleave', clearCrosshair);
    }

    function renderSimulatorChart(forestVal, eduVal, waterVal, ecoScore, eduScore, co2Saved) {
      if (!chartSvg) return;

      // 1. Continuous mathematical models for t in [0, 5]
      // Ecosystem: Logistic S-curve E(t) = E0 + (Emax - E0) / (1 + e^(-k(t - t0)))
      const ecoE0 = ecoScore === 0 ? 0 : Math.max(8, Math.round(ecoScore * 0.34));
      const ecoEmax =
        ecoScore === 0
          ? 0
          : Math.min(100, Math.round(ecoScore * 1.14 + Math.min(forestVal, waterVal) * 0.04));
      const ecoK = Number((0.95 + ((forestVal + waterVal) / 200) * 0.95).toFixed(2));
      const ecoT0 = Number((2.9 - ((forestVal * 0.55 + waterVal * 0.45) / 100) * 1.4).toFixed(2));

      // Education: Saturating exponential G(t) = G0 + (Gmax - G0) * (1 - e^(-r*t))
      const eduG0 = eduScore === 0 ? 0 : Math.max(6, Math.round(eduScore * 0.28));
      const eduGmax =
        eduScore === 0 ? 0 : Math.min(100, Math.round(eduScore * 1.16 + eduVal * 0.04));
      const eduR = Number((0.35 + (eduVal / 100) * 0.75).toFixed(2));

      // CO2: Smooth non-linear power growth C(t) = C0 + a * t^p
      const co2C0 = Math.round(co2Saved * 0.48);
      const co2P = Number((1.35 + (forestVal + waterVal) / 400).toFixed(2));
      const co2A =
        co2Saved === 0
          ? 0
          : Math.round(
              ((5 * co2Saved - 5 * co2C0) * (co2P + 1)) / Math.pow(CHART_T_MAX, co2P + 1)
            );

      const evalFunctions = (t) => {
        const eco =
          ecoEmax === 0
            ? 0
            : ecoE0 + (ecoEmax - ecoE0) / (1 + Math.exp(-ecoK * (t - ecoT0)));
        const edu =
          eduGmax === 0 ? 0 : eduG0 + (eduGmax - eduG0) * (1 - Math.exp(-eduR * t));
        const co2Tons = co2Saved === 0 ? 0 : co2C0 + co2A * Math.pow(t, co2P);
        const co2Norm = Math.min(100, Math.max(0, (co2Tons / MAX_CO2_PEAK) * 100));
        return { eco, edu, co2Tons, co2Norm };
      };

      currentEvalFn = evalFunctions;

      // Clear legacy bar group if present
      if (chartBarsEl) {
        chartBarsEl.innerHTML = '';
      }

      // 2. Math-plot minor & major grid
      if (chartGridEl) {
        chartGridEl.innerHTML = '';

        // Minor gridlines
        [12.5, 37.5, 62.5, 87.5].forEach((tick) => {
          const y = scoreToY(tick);
          chartGridEl.appendChild(
            createSvgEl('line', {
              x1: CHART_PAD_LEFT,
              y1: y.toFixed(1),
              x2: CHART_PAD_LEFT + CHART_PLOT_W,
              y2: y.toFixed(1),
              class: 'sim-chart-grid-line--minor'
            })
          );
        });
        [0.5, 1.5, 2.5, 3.5, 4.5].forEach((tTick) => {
          const x = tToX(tTick);
          chartGridEl.appendChild(
            createSvgEl('line', {
              x1: x.toFixed(1),
              y1: CHART_PAD_TOP,
              x2: x.toFixed(1),
              y2: CHART_BASE_Y,
              class: 'sim-chart-grid-line--minor'
            })
          );
        });

        // Major gridlines
        [25, 50, 75, 100].forEach((tick) => {
          const y = scoreToY(tick);
          chartGridEl.appendChild(
            createSvgEl('line', {
              x1: CHART_PAD_LEFT,
              y1: y.toFixed(1),
              x2: CHART_PAD_LEFT + CHART_PLOT_W,
              y2: y.toFixed(1),
              class: 'sim-chart-grid-line'
            })
          );
        });
        [1, 2, 3, 4, 5].forEach((tTick) => {
          const x = tToX(tTick);
          chartGridEl.appendChild(
            createSvgEl('line', {
              x1: x.toFixed(1),
              y1: CHART_PAD_TOP,
              x2: x.toFixed(1),
              y2: CHART_BASE_Y,
              class: 'sim-chart-grid-line'
            })
          );
        });
      }

      // 3. Axes with arrows & labels
      if (chartAxesEl) {
        chartAxesEl.innerHTML = '';
        const xEnd = CHART_PAD_LEFT + CHART_PLOT_W + 10;
        const yTop = CHART_PAD_TOP - 8;

        // X and Y axis lines
        chartAxesEl.appendChild(
          createSvgEl('line', {
            x1: CHART_PAD_LEFT,
            y1: CHART_BASE_Y,
            x2: xEnd,
            y2: CHART_BASE_Y,
            class: 'sim-chart-axis-line'
          })
        );
        chartAxesEl.appendChild(
          createSvgEl('line', {
            x1: CHART_PAD_LEFT,
            y1: CHART_BASE_Y,
            x2: CHART_PAD_LEFT,
            y2: yTop,
            class: 'sim-chart-axis-line'
          })
        );

        // Arrow tips
        chartAxesEl.appendChild(
          createSvgEl('polygon', {
            points: `${xEnd},${CHART_BASE_Y - 3.5} ${xEnd + 6},${CHART_BASE_Y} ${xEnd},${CHART_BASE_Y + 3.5}`,
            class: 'sim-chart-axis-arrow'
          })
        );
        chartAxesEl.appendChild(
          createSvgEl('polygon', {
            points: `${CHART_PAD_LEFT - 3.5},${yTop} ${CHART_PAD_LEFT},${yTop - 6} ${CHART_PAD_LEFT + 3.5},${yTop}`,
            class: 'sim-chart-axis-arrow'
          })
        );

        // Axis titles
        const yTitle = createSvgEl('text', {
          x: CHART_PAD_LEFT + 8,
          y: yTop + 4,
          class: 'sim-chart-axis-title'
        });
        yTitle.textContent = 'f(t)';
        chartAxesEl.appendChild(yTitle);

        const xTitle = createSvgEl('text', {
          x: xEnd + 10,
          y: CHART_BASE_Y + 3.5,
          'text-anchor': 'start',
          class: 'sim-chart-axis-title'
        });
        xTitle.textContent = 't (yıl)';
        chartAxesEl.appendChild(xTitle);

        // Y ticks: 0, 25, 50, 75, 100
        [0, 25, 50, 75, 100].forEach((tick) => {
          const y = scoreToY(tick);
          const label = createSvgEl('text', {
            x: CHART_PAD_LEFT - 8,
            y: (y + 3.5).toFixed(1),
            'text-anchor': 'end',
            class: 'sim-chart-axis-label'
          });
          label.textContent = String(tick);
          chartAxesEl.appendChild(label);
        });

        // X ticks: 0..5 with 2026..2030 sub-labels
        const subYears = ['2026', '2027', '2028', '2029', '2030', '+5y'];
        for (let tTick = 0; tTick <= 5; tTick += 1) {
          const x = tToX(tTick);
          const tickLbl = createSvgEl('text', {
            x: x.toFixed(1),
            y: CHART_BASE_Y + 15,
            'text-anchor': 'middle',
            class: 'sim-chart-axis-label'
          });
          tickLbl.textContent = String(tTick);
          chartAxesEl.appendChild(tickLbl);

          const subLbl = createSvgEl('text', {
            x: x.toFixed(1),
            y: CHART_BASE_Y + 29,
            'text-anchor': 'middle',
            class: 'sim-chart-axis-label',
            opacity: '0.75'
          });
          subLbl.textContent = subYears[tTick];
          chartAxesEl.appendChild(subLbl);
        }
      }

      // 4. Sample >= 80 continuous points per curve
      const ecoSamples = [];
      const eduSamples = [];
      const co2Samples = [];

      for (let i = 0; i < CHART_SAMPLES; i += 1) {
        const t = (i / (CHART_SAMPLES - 1)) * CHART_T_MAX;
        const x = tToX(t);
        const vals = evalFunctions(t);
        ecoSamples.push({ x, y: scoreToY(vals.eco), val: vals.eco });
        eduSamples.push({ x, y: scoreToY(vals.edu), val: vals.edu });
        co2Samples.push({ x, y: scoreToY(vals.co2Norm), val: vals.co2Tons });
      }

      const ecoPath = buildSampledPath(ecoSamples);
      const eduPath = buildSampledPath(eduSamples);
      const co2Path = buildSampledPath(co2Samples);

      if (chartEcoLineEl) {
        chartEcoLineEl.setAttribute('d', ecoPath);
      }
      if (chartEduLineEl) {
        chartEduLineEl.setAttribute('d', eduPath);
      }
      if (chartEcoAreaEl) {
        const firstX = ecoSamples[0].x.toFixed(2);
        const lastX = ecoSamples[ecoSamples.length - 1].x.toFixed(2);
        chartEcoAreaEl.setAttribute(
          'd',
          `${ecoPath} L ${lastX},${CHART_BASE_Y} L ${firstX},${CHART_BASE_Y} Z`
        );
      }

      if (chartCo2CurveEl) {
        chartCo2CurveEl.innerHTML = '';
        const firstX = co2Samples[0].x.toFixed(2);
        const lastX = co2Samples[co2Samples.length - 1].x.toFixed(2);
        chartCo2CurveEl.appendChild(
          createSvgEl('path', {
            d: `${co2Path} L ${lastX},${CHART_BASE_Y} L ${firstX},${CHART_BASE_Y} Z`,
            class: 'sim-chart-co2-area'
          })
        );
        chartCo2CurveEl.appendChild(
          createSvgEl('path', {
            d: co2Path,
            class: 'sim-chart-co2-curve'
          })
        );
      }

      // 5. Inflection marker & endpoint value labels
      if (chartPointsEl) {
        chartPointsEl.innerHTML = '';
        const endVals = evalFunctions(CHART_T_MAX);

        if (ecoScore > 0) {
          const inflectVals = evalFunctions(ecoT0);
          const infX = tToX(ecoT0);
          const infY = scoreToY(inflectVals.eco);
          const infGroup = createSvgEl('g', { class: 'sim-chart-inflection' });
          const infDot = createSvgEl('circle', {
            cx: infX.toFixed(1),
            cy: infY.toFixed(1),
            r: 4.5,
            class: 'sim-chart-inflection-dot'
          });
          const infTitle = createSvgEl('title');
          infTitle.textContent = `Büküm noktası t₀ = ${ecoT0.toFixed(2)} yıl (E = ${inflectVals.eco.toFixed(1)})`;
          infDot.appendChild(infTitle);

          const infLabel = createSvgEl('text', {
            x: (infX - 7).toFixed(1),
            y: Math.max(CHART_PAD_TOP + 10, infY - 10).toFixed(1),
            'text-anchor': 'end',
            class: 'sim-chart-inflection-label'
          });
          infLabel.textContent = `t₀=${ecoT0.toFixed(1)}`;
          infGroup.appendChild(infDot);
          infGroup.appendChild(infLabel);
          chartPointsEl.appendChild(infGroup);
        }

        const lastEcoPt = ecoSamples[ecoSamples.length - 1];
        const lastEduPt = eduSamples[eduSamples.length - 1];

        const ecoEndDot = createSvgEl('circle', {
          cx: lastEcoPt.x.toFixed(1),
          cy: lastEcoPt.y.toFixed(1),
          r: 4.5,
          class: 'sim-chart-point sim-chart-point--eco'
        });
        chartPointsEl.appendChild(ecoEndDot);

        const eduEndDot = createSvgEl('circle', {
          cx: lastEduPt.x.toFixed(1),
          cy: lastEduPt.y.toFixed(1),
          r: 4.5,
          class: 'sim-chart-point sim-chart-point--edu'
        });
        chartPointsEl.appendChild(eduEndDot);

        let ecoLabelY = lastEcoPt.y + 3.5;
        let eduLabelY = lastEduPt.y + 3.5;
        if (Math.abs(ecoLabelY - eduLabelY) < 13) {
          if (lastEcoPt.y <= lastEduPt.y) {
            ecoLabelY = Math.max(CHART_PAD_TOP + 8, lastEcoPt.y - 4);
            eduLabelY = Math.min(CHART_BASE_Y - 2, ecoLabelY + 13);
          } else {
            eduLabelY = Math.max(CHART_PAD_TOP + 8, lastEduPt.y - 4);
            ecoLabelY = Math.min(CHART_BASE_Y - 2, eduLabelY + 13);
          }
        }

        const ecoValLabel = createSvgEl('text', {
          x: (lastEcoPt.x + 8).toFixed(1),
          y: ecoLabelY.toFixed(1),
          class: 'sim-chart-value-label sim-chart-value-label--eco'
        });
        ecoValLabel.textContent = String(Math.round(endVals.eco));
        chartPointsEl.appendChild(ecoValLabel);

        const eduValLabel = createSvgEl('text', {
          x: (lastEduPt.x + 8).toFixed(1),
          y: eduLabelY.toFixed(1),
          class: 'sim-chart-value-label sim-chart-value-label--edu'
        });
        eduValLabel.textContent = String(Math.round(endVals.edu));
        chartPointsEl.appendChild(eduValLabel);
      }

      // 6. Live formulas, totals & default readout
      if (formulaEcoEl) {
        formulaEcoEl.textContent = `E(t) = ${ecoE0} + ${Math.max(0, ecoEmax - ecoE0)} / (1 + e^(−${ecoK.toFixed(2)}(t − ${ecoT0.toFixed(2)})))`;
      }
      if (formulaEduEl) {
        formulaEduEl.textContent = `G(t) = ${eduG0} + ${Math.max(0, eduGmax - eduG0)}·(1 − e^(−${eduR.toFixed(2)}t))`;
      }
      if (formulaCo2El) {
        formulaCo2El.textContent = `C(t) = ${formatTurkishNumber(co2C0)} + ${formatTurkishNumber(co2A)}·t^${co2P.toFixed(2)}`;
      }

      const endVals = evalFunctions(CHART_T_MAX);
      const total5YearCo2 = Math.round(
        co2Saved === 0
          ? 0
          : co2C0 * CHART_T_MAX + (co2A * Math.pow(CHART_T_MAX, co2P + 1)) / (co2P + 1)
      );

      defaultReadoutText = `Grafik üzerinde gezinin (t = 0–5 yıl) • t = 5 sonunda E(5) = ${endVals.eco.toFixed(1).replace('.', ',')}, G(5) = ${endVals.edu.toFixed(1).replace('.', ',')}, C(5) = ${formatTurkishNumber(Math.round(endVals.co2Tons))} t/yıl`;
      clearCrosshair();

      if (chartTotalBadgeEl) {
        chartTotalBadgeEl.textContent = `5 Yıllık Toplam: ${formatTurkishNumber(total5YearCo2)} t CO₂`;
      }
      if (chartCaptionEl) {
        chartCaptionEl.textContent = `S-eğrisi büküm noktası t₀ = ${ecoT0.toFixed(2).replace('.', ',')} yıl • t = 5 sonunda Ekosistem ${Math.round(endVals.eco)}/100, Eğitim ${Math.round(endVals.edu)}/100.`;
      }
      if (chartDescEl) {
        chartDescEl.textContent = `t = 0 ile 5 yıl arasında sürekli lojistik ekosistem eğrisi, üstel doygunluk eğitim eğrisi ve güç fonksiyonlu CO₂ tasarruf eğrisi; 5 yıllık toplam ${formatTurkishNumber(total5YearCo2)} ton CO₂ öngörülüyor.`;
      }
    }

    function clampPercent(val) {
      const parsed = Number(val);
      if (!Number.isFinite(parsed)) return 50;
      return Math.min(100, Math.max(0, Math.round(parsed)));
    }

    function syncPresetButtonStates(forest, edu, water) {
      presetButtons.forEach((btn) => {
        const key = btn.getAttribute('data-preset');
        const preset = key ? SIMULATOR_PRESETS[key] : null;
        const isMatch =
          Boolean(preset) &&
          preset.forest === forest &&
          preset.edu === edu &&
          preset.water === water;

        btn.classList.toggle('active', isMatch);
        btn.classList.toggle('btn-success', isMatch);
        btn.classList.toggle('btn-outline-success', !isMatch);
        btn.setAttribute('aria-pressed', String(isMatch));
      });
    }

    function getSimulatorSummary(forest, edu, water, ecoScore, eduScore, overall) {
      const spread = Math.max(forest, edu, water) - Math.min(forest, edu, water);

      if (forest + edu + water < 60) {
        return {
          label: 'Düşük Yatırım Riski',
          barClass: 'bg-danger',
          insight:
            'Bütçe üç alanda da çok düşük kaldı. Sensör ağı eksik kalırsa erken uyarılar gecikir, eğitim payı düşerse öğrenciler saha verisine ulaşamaz.'
        };
      }

      if (overall >= 88 && spread <= 25) {
        return {
          label: 'Güçlü Uyum',
          barClass: 'bg-success',
          insight:
            'Orman sensörleri, su tasarrufu ve sınıf eğitimleri aynı anda güçlü ilerliyor. Sahada toplanan her veri doğrudan okullarda deney malzemesine dönüşüyor.'
        };
      }

      if (forest >= edu + 20 || water >= edu + 20) {
        return {
          label: 'Saha Koruma Öncelikli',
          barClass: 'bg-success',
          insight:
            'Orman izleme ve akıllı sulama gayet güçlü çalışıyor. Eğitim payını biraz yükseltirseniz okullar bu canlı verilerden daha çok yararlanabilir.'
        };
      }

      if (edu >= forest + 20 && edu >= water + 20) {
        return {
          label: 'Eğitim Öncelikli',
          barClass: 'bg-warning',
          insight:
            'EkoSınıf modülleri sayesinde öğrenciler doğa verilerine hızla ulaşıyor. Orman ve su sensörlerini artırmak sınıf deneylerini canlı verilerle besleyecektir.'
        };
      }

      if (ecoScore >= 70 && eduScore >= 65) {
        return {
          label: 'Dengeli Dağılım',
          barClass: 'bg-success',
          insight:
            'Kaynaklar doğa koruma ile sınıf eğitimleri arasında dengeli bölünmüş durumda; hem ormanlar izleniyor hem okullar düzenli veri alıyor.'
        };
      }

      return {
        label: 'Orta Düzey Denge',
        barClass: 'bg-info',
        insight:
          'Temel ihtiyaçlar karşılanıyor; üç başlığı birbirine yaklaştırarak yıllık CO₂ tasarrufunu daha da yükseltebilirsiniz.'
      };
    }

    function renderSimulator() {
      const forest = clampPercent(forestSlider.value);
      const edu = clampPercent(eduSlider.value);
      const water = clampPercent(waterSlider.value);

      if (forestValueEl) forestValueEl.textContent = `%${forest}`;
      if (eduValueEl) eduValueEl.textContent = `%${edu}`;
      if (waterValueEl) waterValueEl.textContent = `%${water}`;

      const ecoScore = Math.min(
        100,
        Math.max(0, Math.round(forest * 0.52 + water * 0.42 + edu * 0.2 + Math.min(forest, water) * 0.34))
      );
      const eduScore = Math.min(
        100,
        Math.max(
          0,
          Math.round(edu * 0.76 + forest * 0.2 + water * 0.16 + Math.min(edu, Math.max(forest, water)) * 0.28)
        )
      );
      const co2Saved = Math.round(forest * 120 + water * 85 + edu * 45);
      const overall = Math.min(100, Math.max(0, Math.round((ecoScore + eduScore) / 2)));

      if (ecoScoreEl) ecoScoreEl.textContent = `${ecoScore}/100`;
      if (eduScoreEl) eduScoreEl.textContent = `${eduScore}/100`;
      if (co2SavedEl) co2SavedEl.textContent = `${formatTurkishNumber(co2Saved)} t`;

      const summary = getSimulatorSummary(forest, edu, water, ecoScore, eduScore, overall);

      if (balanceLabelEl) balanceLabelEl.textContent = summary.label;
      if (insightTextEl) insightTextEl.textContent = summary.insight;

      if (progressBarEl) {
        progressBarEl.style.width = `${overall}%`;
        progressBarEl.setAttribute('aria-valuenow', String(overall));
        progressBarEl.classList.remove('bg-success', 'bg-warning', 'bg-danger', 'bg-info');
        progressBarEl.classList.add(summary.barClass);
      }

      syncPresetButtonStates(forest, edu, water);
      renderSimulatorChart(forest, edu, water, ecoScore, eduScore, co2Saved);
    }

    function applyValues(values) {
      forestSlider.value = String(clampPercent(values.forest));
      eduSlider.value = String(clampPercent(values.edu));
      waterSlider.value = String(clampPercent(values.water));
      renderSimulator();
    }

    [forestSlider, eduSlider, waterSlider].forEach((slider) => {
      slider.addEventListener('input', renderSimulator);
    });

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const presetKey = btn.getAttribute('data-preset');
        const preset = presetKey ? SIMULATOR_PRESETS[presetKey] : null;
        if (preset) {
          applyValues(preset);
        }
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        applyValues(SIMULATOR_DEFAULTS);
      });
    }

    renderSimulator();
  }

  /* -------------------------------------------------------------------------
   * 5. Projects Filter, Live Search & Detail Modal
   * ---------------------------------------------------------------------- */
  function openProjectModal(detailId, fallbackCardEl) {
    const modalEl = byId('projectDetailModal');
    if (!modalEl) return;

    const titleEl = byId('modalProjectTitle');
    const categoryEl = byId('modalProjectCategory');
    const bodyEl = byId('modalProjectBody');
    const impactEl = byId('modalProjectImpact');

    const details = PROJECT_DETAILS[detailId];

    if (details) {
      if (titleEl) titleEl.textContent = details.title;
      if (categoryEl) {
        categoryEl.textContent = details.category;
        categoryEl.className = `badge rounded-pill mb-1 ${details.badgeClass}`;
      }
      if (bodyEl) bodyEl.textContent = details.body;
      if (impactEl) impactEl.textContent = details.impact;
    } else if (fallbackCardEl) {
      const cardTitle = fallbackCardEl.querySelector('h3');
      const cardCat = fallbackCardEl.querySelector('.badge');
      const cardDesc = fallbackCardEl.querySelector('p');

      if (titleEl) titleEl.textContent = cardTitle ? cardTitle.textContent.trim() : 'Proje Detayı';
      if (categoryEl) categoryEl.textContent = cardCat ? cardCat.textContent.trim() : 'Modül';
      if (bodyEl) bodyEl.textContent = cardDesc ? cardDesc.textContent.trim() : '';
      if (impactEl) impactEl.textContent = 'Bu modül DoğaBilge AI saha ve eğitim ekosistemiyle uyumludur.';
    }

    if (window.bootstrap && typeof window.bootstrap.Modal === 'function') {
      const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      if (modalInstance && typeof modalInstance.show === 'function') {
        modalInstance.show();
      }
    }
  }

  function initProjectsSection() {
    const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
    const searchInput = byId('projectSearchInput');
    const projectItems = Array.from(document.querySelectorAll('#projectsGrid .project-item'));
    const emptyState = byId('projectsEmptyState');
    const projectsGrid = byId('projectsGrid');

    let activeCategory = 'all';

    function applyProjectFilters(animateCards = false) {
      const query = searchInput ? searchInput.value.trim().toLocaleLowerCase('tr-TR') : '';
      let visibleCount = 0;

      projectItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category') || '';
        const itemTitle = (item.getAttribute('data-title') || '').toLocaleLowerCase('tr-TR');
        const itemText = (item.textContent || '').toLocaleLowerCase('tr-TR');

        const matchesCategory = activeCategory === 'all' || itemCategory === activeCategory;
        const matchesQuery = !query || itemTitle.includes(query) || itemText.includes(query);
        const isVisible = matchesCategory && matchesQuery;

        item.classList.toggle('d-none', !isVisible);
        if (isVisible) {
          if (animateCards) {
            const card = item.querySelector('.project-card') || item;
            if (card.classList.contains('reveal-ready')) {
              card.classList.add('is-revealed');
            }
            triggerAnimationClass(card, 'card-filter-enter', Math.min(visibleCount, 6) * 40);
          }
          visibleCount += 1;
        }
      });

      if (emptyState) {
        emptyState.classList.toggle('d-none', visibleCount > 0);
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-filter') || 'all';

        filterButtons.forEach((otherBtn) => {
          const isCurrent = otherBtn === btn;
          otherBtn.classList.toggle('active', isCurrent);
          otherBtn.classList.toggle('btn-success', isCurrent);
          otherBtn.classList.toggle('btn-outline-success', !isCurrent);
          otherBtn.setAttribute('aria-pressed', String(isCurrent));
        });

        applyProjectFilters(true);
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => applyProjectFilters(true));
      searchInput.addEventListener('search', () => applyProjectFilters(true));
    }

    if (projectsGrid) {
      projectsGrid.addEventListener('click', (event) => {
        const trigger =
          event.target instanceof Element ? event.target.closest('[data-open-project]') : null;
        if (!trigger) return;

        const detailId = trigger.getAttribute('data-open-project') || '';
        const cardItem = trigger.closest('.project-item');
        openProjectModal(detailId, cardItem);
      });
    }

    applyProjectFilters();
  }

  /* -------------------------------------------------------------------------
   * 6. Mini Bilgi Yarışması (Quiz)
   * ---------------------------------------------------------------------- */
  function initQuiz() {
    const progressEl = byId('quizProgress');
    const scoreEl = byId('quizScore');
    const questionEl = byId('quizQuestion');
    const optionsEl = byId('quizOptions');
    const feedbackEl = byId('quizFeedback');
    const nextBtn = byId('quizNextBtn');
    const restartBtn = byId('quizRestartBtn');

    if (!questionEl || !optionsEl || !nextBtn || !restartBtn) return;

    const POINTS_PER_QUESTION = 20;
    let currentIndex = 0;
    let score = 0;
    let correctCount = 0;
    let answered = false;

    function resetFeedback() {
      if (!feedbackEl) return;
      feedbackEl.classList.add('d-none');
      feedbackEl.classList.remove('alert-success', 'alert-danger', 'alert-info');
      feedbackEl.textContent = '';
    }

    function updateHeader() {
      if (progressEl) {
        const displayIndex = Math.min(currentIndex + 1, QUIZ_QUESTIONS.length);
        progressEl.textContent = `Soru ${displayIndex} / ${QUIZ_QUESTIONS.length}`;
      }
      if (scoreEl) {
        scoreEl.textContent = `Puan: ${score}`;
      }
    }

    function renderQuizResult() {
      if (progressEl) {
        progressEl.textContent = `Tamamlandı (${QUIZ_QUESTIONS.length}/${QUIZ_QUESTIONS.length})`;
      }
      if (scoreEl) {
        scoreEl.textContent = `Puan: ${score}`;
      }

      questionEl.textContent = `Tebrikler! Yarışmayı ${QUIZ_QUESTIONS.length} soruda ${correctCount} doğru ve ${score} puanla tamamladınız.`;
      optionsEl.innerHTML = '';

      if (feedbackEl) {
        feedbackEl.classList.remove('d-none', 'alert-danger');
        feedbackEl.classList.add(correctCount >= 3 ? 'alert-success' : 'alert-info');
        feedbackEl.textContent =
          correctCount >= 4
            ? 'Tebrikler, doğa ve yeşil yapay zeka konularına oldukça hakimsiniz! Yukarıdaki simülatörde farklı senaryoları da deneyebilirsiniz.'
            : 'Güzel bir deneme! Yukarıdaki proje kartlarına ve SSS bölümüne göz attıktan sonra testi yeniden çözebilirsiniz.';
      }

      nextBtn.disabled = true;
      nextBtn.classList.add('d-none');
      triggerAnimationClass(questionEl, 'panel-swap-enter');
      triggerAnimationClass(feedbackEl, 'panel-swap-enter');
    }

    function handleOptionSelection(selectedIndex) {
      if (answered) return;
      answered = true;

      const currentQuestion = QUIZ_QUESTIONS[currentIndex];
      const isCorrect = selectedIndex === currentQuestion.correctIndex;
      const optionButtons = Array.from(optionsEl.querySelectorAll('button'));

      optionButtons.forEach((btn, idx) => {
        btn.disabled = true;
        btn.classList.remove('btn-outline-secondary');

        if (idx === currentQuestion.correctIndex) {
          btn.classList.add('btn-success');
        } else if (idx === selectedIndex && !isCorrect) {
          btn.classList.add('btn-danger');
        } else {
          btn.classList.add('btn-outline-secondary');
        }
      });

      if (isCorrect) {
        score += POINTS_PER_QUESTION;
        correctCount += 1;
      }

      updateHeader();

      if (feedbackEl) {
        feedbackEl.classList.remove('d-none', 'alert-success', 'alert-danger', 'alert-info');
        feedbackEl.classList.add(isCorrect ? 'alert-success' : 'alert-danger');
        feedbackEl.textContent = `${isCorrect ? 'Doğru yanıt! ' : 'Yanlış yanıt. '}${currentQuestion.explanation}`;
      }

      nextBtn.disabled = false;
      nextBtn.innerHTML =
        currentIndex === QUIZ_QUESTIONS.length - 1
          ? 'Sonucu Gör <i class="bi bi-trophy-fill ms-1" aria-hidden="true"></i>'
          : 'Sonraki Soru <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>';
    }

    function renderQuestion(animateSwap = false) {
      answered = false;
      resetFeedback();
      updateHeader();

      const currentQuestion = QUIZ_QUESTIONS[currentIndex];
      questionEl.textContent = `${currentIndex + 1}. ${currentQuestion.question}`;
      optionsEl.innerHTML = '';

      const optionLetters = ['A', 'B', 'C', 'D'];
      currentQuestion.options.forEach((optionText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-outline-secondary text-start rounded-3 py-2 px-3 d-flex align-items-start gap-2';

        const letterSpan = document.createElement('span');
        letterSpan.className = 'fw-bold';
        letterSpan.textContent = `${optionLetters[idx] || idx + 1})`;

        const textSpan = document.createElement('span');
        textSpan.textContent = optionText;

        btn.appendChild(letterSpan);
        btn.appendChild(textSpan);
        btn.addEventListener('click', () => handleOptionSelection(idx));
        optionsEl.appendChild(btn);
      });

      nextBtn.classList.remove('d-none');
      nextBtn.disabled = true;
      nextBtn.innerHTML = 'Sonraki Soru <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>';

      if (animateSwap) {
        triggerAnimationClass(questionEl, 'panel-swap-enter');
        triggerAnimationClass(optionsEl, 'panel-swap-enter');
      }
    }

    nextBtn.addEventListener('click', () => {
      if (!answered) return;
      currentIndex += 1;
      if (currentIndex < QUIZ_QUESTIONS.length) {
        renderQuestion(true);
      } else {
        renderQuizResult();
      }
    });

    restartBtn.addEventListener('click', () => {
      currentIndex = 0;
      score = 0;
      correctCount = 0;
      answered = false;
      renderQuestion(true);
    });

    renderQuestion(false);
  }

  /* -------------------------------------------------------------------------
   * 7. Contact Form Validation & Bootstrap Toast
   * ---------------------------------------------------------------------- */
  function initContactForm() {
    const form = byId('contactForm');
    if (!form) return;

    const fullNameInput = byId('fullName');
    const emailInput = byId('emailInput');
    const roleSelect = byId('roleSelect');
    const messageInput = byId('messageInput');
    const toastEl = byId('feedbackToast');
    const toastMessageEl = byId('toastMessage');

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
          message: 'Lütfen geçerli bir e-posta adresi girin (örn. zeynep.karaca@okul.edu.tr).'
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
        minLength = 15,
        minWords = 3,
        optional = false,
        fieldLabel = 'Mesaj'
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
            message: `${fieldLabel} alanındaki kelimeler okunabilir Türkçe veya gerçek sözcüklerden oluşmalıdır.`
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
          message: `Lütfen ${fieldLabel.toLowerCase()} alanında en az ${minWords} anlamlı kelime kullanarak açıklayıcı bir ifade yazın.`
        };
      }

      return { valid: true, message: '' };
    }

    function setFieldValidity(fieldEl, isValid, errorMessage, neutralWhenEmpty = false) {
      if (!fieldEl) return isValid;
      if (neutralWhenEmpty) {
        fieldEl.classList.remove('is-invalid', 'is-valid');
        fieldEl.removeAttribute('aria-invalid');
        return true;
      }

      fieldEl.classList.toggle('is-invalid', !isValid);
      fieldEl.classList.toggle('is-valid', isValid);
      fieldEl.setAttribute('aria-invalid', String(!isValid));

      const feedback = fieldEl.parentElement
        ? fieldEl.parentElement.querySelector('.invalid-feedback')
        : null;
      if (feedback && errorMessage && !isValid) {
        feedback.textContent = errorMessage;
      }
      return isValid;
    }

    function validateAllFields() {
      const nameRes = validateRealisticName(fullNameInput ? fullNameInput.value : '');
      const emailRes = validateRealisticEmail(emailInput ? emailInput.value : '');
      const roleValue = roleSelect ? roleSelect.value.trim() : '';
      const msgRes = validateMeaningfulText(messageInput ? messageInput.value : '', {
        minLength: 15,
        minWords: 3,
        fieldLabel: 'Mesaj'
      });

      const isNameValid = setFieldValidity(fullNameInput, nameRes.valid, nameRes.message);
      const isEmailValid = setFieldValidity(emailInput, emailRes.valid, emailRes.message);
      const isRoleValid = setFieldValidity(
        roleSelect,
        roleValue !== '',
        'Lütfen bir katılım rolü seçin.'
      );
      const isMessageValid = setFieldValidity(messageInput, msgRes.valid, msgRes.message);

      return isNameValid && isEmailValid && isRoleValid && isMessageValid;
    }

    function showToast(message) {
      if (toastMessageEl) {
        toastMessageEl.textContent = message;
      }
      if (!toastEl) return;

      if (window.bootstrap && typeof window.bootstrap.Toast === 'function') {
        const toastInstance = window.bootstrap.Toast.getOrCreateInstance(toastEl, {
          delay: 4500
        });
        if (toastInstance && typeof toastInstance.show === 'function') {
          toastInstance.show();
          return;
        }
      }

      toastEl.classList.add('show');
    }

    [fullNameInput, emailInput, roleSelect, messageInput].forEach((field) => {
      if (!field) return;
      const eventName = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(eventName, () => {
        field.classList.remove('is-invalid', 'is-valid');
        field.removeAttribute('aria-invalid');
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!validateAllFields()) {
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid && typeof firstInvalid.focus === 'function') {
          firstInvalid.focus();
        }
        return;
      }

      const applicantName = fullNameInput ? fullNameInput.value.trim().replace(/\s+/g, ' ') : '';
      form.reset();

      [fullNameInput, emailInput, roleSelect, messageInput].forEach((field) => {
        if (!field) return;
        field.classList.remove('is-valid', 'is-invalid');
        field.removeAttribute('aria-invalid');
      });

      const toastText = applicantName
        ? `Teşekkürler ${applicantName}! DoğaBilge AI başvurunuz başarıyla alındı.`
        : 'Başvurunuz başarıyla alındı!';
      showToast(toastText);
    });
  }

  /* -------------------------------------------------------------------------
   * 8. Konum & Yeşil Üretim Fabrikası (#lokasyon)
   * ---------------------------------------------------------------------- */
  function initLocationSection() {
    const tabButtons = Array.from(document.querySelectorAll('[data-location-tab]'));
    const cardMerkez = byId('locationCardMerkez');
    const cardFabrika = byId('locationCardFabrika');
    const pinMerkez = byId('mapPinMerkez');
    const pinFabrika = byId('mapPinFabrika');

    const activeBadge = byId('locationActiveBadge');
    const activeTitle = byId('locationActiveTitle');
    const activeCoords = byId('locationActiveCoords');
    const activeAddress = byId('locationActiveAddress');
    const activeHours = byId('locationActiveHours');
    const activeMapLink = byId('locationActiveMapLink');

    const activeMapCard = byId('locationMapCard');
    const activeSummaryBox = activeMapCard ? activeMapCard.querySelector('.bg-body-tertiary') : null;

    if (tabButtons.length === 0 && !cardMerkez && !cardFabrika) return;

    function selectLocation(key, animateSwap = false) {
      const data = LOCATION_DATA[key] || LOCATION_DATA.merkez;
      const activeKey = LOCATION_DATA[key] ? key : 'merkez';

      tabButtons.forEach((btn) => {
        const isCurrent = btn.getAttribute('data-location-tab') === activeKey;
        btn.classList.toggle('active', isCurrent);
        btn.classList.toggle('btn-success', isCurrent);
        btn.classList.toggle('btn-outline-success', !isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      if (cardMerkez) {
        cardMerkez.classList.toggle('is-active', activeKey === 'merkez');
      }
      if (cardFabrika) {
        cardFabrika.classList.toggle('is-active', activeKey === 'fabrika');
      }

      if (pinMerkez) {
        pinMerkez.style.opacity = activeKey === 'merkez' ? '1' : '0.58';
        pinMerkez.classList.toggle('is-active', activeKey === 'merkez');
      }
      if (pinFabrika) {
        pinFabrika.style.opacity = activeKey === 'fabrika' ? '1' : '0.58';
        pinFabrika.classList.toggle('is-active', activeKey === 'fabrika');
      }

      if (activeBadge) {
        activeBadge.textContent = data.badge;
        activeBadge.className = `badge rounded-pill ${data.badgeClass}`;
      }
      if (activeTitle) activeTitle.textContent = data.title;
      if (activeCoords) activeCoords.textContent = data.coords;
      if (activeAddress) activeAddress.textContent = data.address;
      if (activeHours) activeHours.textContent = data.hours;
      if (activeMapLink) activeMapLink.setAttribute('href', data.mapUrl);

      if (animateSwap) {
        triggerAnimationClass(activeSummaryBox, 'panel-swap-enter');
      }
    }

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-location-tab') || 'merkez';
        selectLocation(key, true);
      });
    });

    [cardMerkez, cardFabrika].forEach((card) => {
      if (!card) return;
      card.addEventListener('click', (event) => {
        if (event.target instanceof Element && event.target.closest('a, button')) return;
        const key = card.getAttribute('data-location-card') || 'merkez';
        selectLocation(key, true);
      });
    });

    if (pinMerkez) {
      pinMerkez.style.cursor = 'pointer';
      pinMerkez.addEventListener('click', () => selectLocation('merkez', true));
    }
    if (pinFabrika) {
      pinFabrika.style.cursor = 'pointer';
      pinFabrika.addEventListener('click', () => selectLocation('fabrika', true));
    }

    selectLocation('merkez', false);
  }

  /* -------------------------------------------------------------------------
   * 9. Hero & Navbar CTA Buttons
   * ---------------------------------------------------------------------- */
  function initCtaButtons() {
    const openDemoModalBtn = byId('openDemoModalBtn');
    const exploreSimulatorBtn = byId('exploreSimulatorBtn');
    const startQuizBtn = byId('startQuizBtn');

    if (openDemoModalBtn) {
      openDemoModalBtn.addEventListener('click', () => {
        openProjectModal('canli-demo', null);
      });
    }

    if (exploreSimulatorBtn) {
      exploreSimulatorBtn.addEventListener('click', () => {
        const simulatorSection = byId('simulator');
        smoothScrollToTarget(simulatorSection);
        const firstSlider = byId('aiForestSlider');
        if (firstSlider && typeof firstSlider.focus === 'function') {
          firstSlider.focus({ preventScroll: true });
        }
      });
    }

    if (startQuizBtn) {
      startQuizBtn.addEventListener('click', () => {
        const quizSection = byId('quiz');
        smoothScrollToTarget(quizSection);
      });
    }
  }

  /* -------------------------------------------------------------------------
   * 10. Botanical Staggered Scroll-Reveal & Card Spotlight
   * ---------------------------------------------------------------------- */
  function initMotionAndSpotlight() {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && typeof window.IntersectionObserver === 'function') {
      const revealSelectors = [
        '.hero-stat-card',
        '.counter-card',
        '.pillar-card',
        '.project-card',
        '.location-card',
        '#locationMapCard',
        '#quiz .card',
        '#faqAccordion',
        '#iletisim .card'
      ];

      const targets = [];
      revealSelectors.forEach((selector) => {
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
    if (!prefersReduced && isPointerFine) {
      document.addEventListener('pointermove', (event) => {
        const card =
          event.target instanceof Element
            ? event.target.closest('.pillar-card, .project-card')
            : null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${Math.round(event.clientX - rect.left)}px`);
        card.style.setProperty('--my', `${Math.round(event.clientY - rect.top)}px`);
      });
    }
  }

  /* -------------------------------------------------------------------------
   * Bootstrap App
   * ---------------------------------------------------------------------- */
  function initApp() {
    initThemeToggle();
    initNavigationAndScroll();
    initImpactCounters();
    initSimulator();
    initProjectsSection();
    initQuiz();
    initLocationSection();
    initContactForm();
    initCtaButtons();
    initMotionAndSpotlight();
  }

  if (document.readyState === 'complete') {
    initApp();
  } else {
    document.addEventListener('DOMContentLoaded', initApp);
  }
})();
