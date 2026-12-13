/**
 * DoğaBilge AI A.Ş. — Showcase Page Logic (tanitim.html)
 * Null-safe vanilla JavaScript for theme sync, 6 manufactured product cards
 * with studio photography, category filtering, detail lightbox modal,
 * smooth scroll, botanical scroll-reveal, and pointer spotlight sheen.
 */
(() => {
  'use strict';

  const THEME_STORAGE_KEY = 'dogabilge-theme';

  const SHOWCASE_PRODUCTS = [
    {
      indexNum: '01',
      id: 'solar-orman-sensor',
      name: 'SolarAI Orman & Bahçe Akustik Sensör Kiti',
      category: 'sensor',
      categoryLabel: 'Doğa Sensörleri',
      badgeClass: 'text-bg-success',
      price: '4.290 TL',
      origin: 'Eskişehir OSB Üretimi',
      warranty: '2 Yıl Saha Garantisi',
      image: './assets/products/solar-orman-sensor.png',
      alt: 'SolarAI güneş enerjili IP67 orman akustik sensör kiti stüdyo fotoğrafı',
      whatItDoes:
        'Ağaç gövdelerini delmeden kayışla sabitlenen bu kutu, orman içindeki tehlikeli sesleri daha duman yükselmeden fark eder.',
      howItWorks:
        'Üzerindeki 3W güneş paneliyle şarj olur ve sesi doğrudan kendi içindeki TinyML çipinde dinler. Yalnızca motorlu testere veya kuru dal çıtırtısı algıladığında 8 km menzilli LoRaWAN ile uyarı gönderir.',
      boxContents: 'Akustik sensör gövdesi, 3W solar kapak, 2x ağaç dostu UV kayış ve hızlı kurulum kartı.',
      specs: [
        '3W monokristal güneş paneli ve 7 gün kesintisiz pil özerkliği',
        '8 km menzilli LoRaWAN kablosuz erken uyarı aktarımı',
        'IP67 yağmur ve toz korumalı geri dönüştürülmüş gövde',
        'DoğaBilge Bulut Panosu ile anlık harita ve SMS uyarısı'
      ],
      productionNote: 'Eskişehir OSB hattında montajlanır ve sevkiyat öncesi akustik oda testinden geçer.'
    },
    {
      indexNum: '02',
      id: 'ekosinif-stem-seti',
      name: 'EkoSınıf Arduino + Yapay Zeka STEM Eğitim Seti',
      category: 'egitim',
      categoryLabel: 'STEM & Eğitim',
      badgeClass: 'text-bg-warning',
      price: '2.450 TL',
      origin: 'Eskişehir & Ankara',
      warranty: '2 Yıl Okul Garantisi',
      image: './assets/products/ekosinif-stem-seti.png',
      alt: 'EkoSınıf ahşap ve biyopolimer kutulu Arduino ve çevre sensörü STEM eğitim seti',
      whatItDoes:
        'Öğrencilerin doğadaki sıcaklık, ışık ve toprak nemi verilerini kendi elleriyle ölçüp yapay zekaya okutmasını sağlar.',
      howItWorks:
        'Kutudan çıkan 8 sensör ve Türkçe 180 sayfalık deney kılavuzu sayesinde sınıfta internet olmadan bile Python veya blok kodlama ile 18 farklı ekoloji deneyi kurulabilir.',
      boxContents: 'Ahşap düzenleyici kutu, mikrodenetleyici kart, 8 çevre sensörü, kablo seti ve 180 syf. Türkçe kılavuz.',
      specs: [
        'Mikrodenetleyici kart + 8 gerçek çevre ve nem sensörü',
        '180 sayfa Türkçe adım adım 18 deney kılavuzu',
        'Köy okulları için tamamen çevrimdışı Python ve blok desteği',
        '30 öğrenciye kadar grup halinde sınıf paylaşımına uygun'
      ],
      productionNote: 'Ahşap düzenleyici ve biyopolimer parçalar Eskişehir atölyemizde hazırlanır.'
    },
    {
      indexNum: '03',
      id: 'suizi-damla-modul',
      name: 'Suİzi Akıllı Damla Sulama & Toprak Nem Modülü',
      category: 'sensor',
      categoryLabel: 'Doğa Sensörleri',
      badgeClass: 'text-bg-success',
      price: '1.890 TL',
      origin: 'Eskişehir OSB Üretimi',
      warranty: '2 Yıl Saha Garantisi',
      image: './assets/products/suizi-damla-modul.png',
      alt: 'Suİzi toprak nem problu ve pirinç vana bağlantılı akıllı sulama kontrolcüsü',
      whatItDoes:
        'Okul bahçelerinde, fidanlıklarda ve seralarda toprağın gerçekten suya ihtiyacı olup olmadığına bakarak gereksiz sulamayı keser.',
      howItWorks:
        'Toprağa batırılan korozyon dirençli prob kök bölgesindeki nemi okur; 7 günlük yağış tahminiyle birleştiğinde yağmur öncesi 12V vanayı otomatik kapalı tutar.',
      boxContents: 'Suİzi kontrol ünitesi, kapasitif toprak nem probu, 12V pirinç vana çıkışı ve montaj aparatı.',
      specs: [
        'Kapasitif, paslanmaya karşı korumalı toprak nem probu',
        '12V solenoid vana rölesi ve %41’e varan su tasarrufu',
        'IP65 dış mekan muhafazası ve uzaktan izleme desteği',
        '7 günlük hava tahminiyle yağış öncesi otomatik sulama erteleme'
      ],
      productionNote: 'Pirinç vana bağlantıları basınç ve sızdırmazlık testinden geçirilerek paketlenir.'
    },
    {
      indexNum: '04',
      id: 'gunes-hava-istasyonu',
      name: 'Güneş Enerjili Eko-Mikro Hava Kalitesi İstasyonu',
      category: 'enerji',
      categoryLabel: 'Yeşil Enerji',
      badgeClass: 'text-bg-info',
      price: '5.690 TL',
      origin: 'Eskişehir OSB Üretimi',
      warranty: '2 Yıl Kalibrasyon',
      image: './assets/products/gunes-hava-istasyonu.png',
      alt: 'Güneş panelli ve siperlikli açık hava mikro hava kalitesi istasyonu',
      whatItDoes:
        'Okul bahçelerinin veya parkların solunan havadaki ince toz (PM2.5), CO₂ yoğunluğu ve UV düzeyini gün boyu takip etmesini sağlar.',
      howItWorks:
        '6W entegre güneş paneli ve LiFePO4 bataryasıyla priz aramadan direğe takılır. Ölçtüğü değerleri açık CSV/JSON formatında öğretmenlerin ve öğrencilerin kullanımına sunar.',
      boxContents: 'Alüminyum siperlikli ölçüm kulesi, 6W entegre solar panel, LiFePO4 batarya ve direk kelepçesi.',
      specs: [
        'Lazer PM2.5 / PM10 partikül ve CO₂ eşdeğeri sensörü',
        '6W güneş paneli + uzun ömürlü LiFePO4 batarya paketi',
        'Sınıflar için açık CSV/JSON veri akışı API desteği',
        'IP66 her hava koşuluna dayanıklı alüminyum radyasyon siperliği'
      ],
      productionNote: 'Alüminyum radyasyon siperliği ve IP66 gövdesi 2 yıl üretici garantilidir.'
    },
    {
      indexNum: '05',
      id: 'biyokalkan-kamera',
      name: 'BiyoKalkan Akıllı Biyo-Gözlem Doğa Kamerası',
      category: 'sensor',
      categoryLabel: 'Doğa Sensörleri',
      badgeClass: 'text-bg-success',
      price: '6.850 TL',
      origin: 'Eskişehir OSB Üretimi',
      warranty: '2 Yıl Saha Garantisi',
      image: './assets/products/biyokalkan-kamera.png',
      alt: 'BiyoKalkan güneş kapaklı ve kızılötesi lensli orman biyoçeşitlilik kamerası',
      whatItDoes:
        'Ormanlardaki kuşları, yaban hayvanlarını ve tozlayıcı böcekleri rahatsız etmeden sayar ve türlerini kaydeder.',
      howItWorks:
        '940nm görünmez kızılötesi ışığı sayesinde gece bile hayvanları ürkütmez. Görüntüyü cihaz içindeki yapay zekayla işleyerek 240’tan fazla Anadolu türünü anında etiketler.',
      boxContents: 'BiyoKalkan kamera, solar kapak modülü, 64 GB endüstriyel SD kart ve kamuflaj kayışı.',
      specs: [
        'Cihaz içinde 240+ Anadolu türü için TinyML görsel tanıma',
        '20 MP fotoğraf + 940nm görünmez gece görüş sensörü',
        'Güneş kapaklı gövde ile tek kurulumda 45 gün bekleme',
        'IP67 su geçirmez kamuflaj kasa ve sessiz tetikleme'
      ],
      productionNote: 'Optik netlik ve gece görüş kalibrasyonu Eskişehir karanlık oda testinde yapılır.'
    },
    {
      indexNum: '06',
      id: 'kompost-geridonusum-kiti',
      name: 'Akıllı Kompost & Geri Dönüşüm Sınıf Laboratuvar Kiti',
      category: 'egitim',
      categoryLabel: 'STEM & Eğitim',
      badgeClass: 'text-bg-warning',
      price: '1.350 TL',
      origin: 'Eskişehir Atölyesi',
      warranty: '2 Yıl Okul Garantisi',
      image: './assets/products/kompost-geridonusum-kiti.png',
      alt: 'Akıllı kompost hazneli ve dijital LCD sıcaklık problu sıfır atık eğitim kiti',
      whatItDoes:
        'Yemekhaneden veya bahçeden çıkan organik atıkların nasıl doğal gübreye dönüştüğünü sınıfta kokusuz ve ölçülebilir biçimde gösterir.',
      howItWorks:
        'Geri dönüştürülmüş biyopolimer hazneye yerleştirilen dijital LCD prob, ayrışma sırasındaki sıcaklık ve nem değişimini öğrencilerin defterine işlemesi için canlı gösterir.',
      boxContents: 'Şeffaf biyopolimer kompost haznesi, dijital LCD prob, gözlem tepsisi ve 8 haftalık sıfır atık kartları.',
      specs: [
        'Geri dönüştürülmüş biyopolimerden şeffaf gözlem haznesi',
        'Dijital LCD ekranlı sıcaklık ve nem ölçüm probu',
        '8 haftalık sınıf gözlem günlüğü ve sıfır atık kartları',
        'İlkokul ve ortaokul öğrencileri için keskin kenarsız güvenli yapı'
      ],
      productionNote: 'İlkokul ve ortaokul öğrencileri için keskin kenarsız güvenli tasarımla üretilir.'
    },
    {
      indexNum: '07',
      id: 'tinyml-solar-node',
      name: 'Güneş Enerjili TinyML Uç Bilişim Güç Ünitesi',
      category: 'enerji',
      categoryLabel: 'Yeşil Enerji',
      badgeClass: 'text-bg-info',
      price: '2.950 TL',
      origin: 'Eskişehir OSB Üretimi',
      warranty: '2 Yıl Güç Garantisi',
      image: './assets/products/tinyml-solar-node.png',
      alt: 'Güneş enerjili MPPT şarj kontrollü ve USB-C/3.3V çıkışlı TinyML güç kutusu',
      whatItDoes:
        'Arazide priz olmayan yerlerde yapay zeka sensörlerinin ve kameraların dört mevsim kesintisiz çalışmasını sağlar.',
      howItWorks:
        '5W katlanır güneş panelinden aldığı enerjiyi akıllı MPPT devresiyle 10.000 mAh LiFePO4 pile aktarır; USB-C ve 3.3V/5V su geçirmez çıkışlardan aynı anda iki sensörü besler.',
      boxContents: 'MPPT solar güç kutusu, 5W katlanır panel, 2x su geçirmez güç kablosu ve montaj kelepçesi.',
      specs: [
        '5W katlanır yüksek verimli monokristal güneş paneli',
        'Akıllı MPPT şarj + 10.000 mAh LiFePO4 soğuğa dayanıklı pil',
        'Sızdırmaz USB-C ve 5V / 3.3V regüle sensör güç çıkışları',
        'IP65 dış mekan muhafazası ve üniversal direk/ağaç kelepçesi'
      ],
      productionNote: 'Her ünite Eskişehir OSB’de 24 saat tam yük ve ters kutup koruma testinden geçer.'
    },
    {
      indexNum: '08',
      id: 'ogretmen-mufredat-paketi',
      name: 'YZ & Ekoloji Öğretmen Müfredat ve Atölye Paketi',
      category: 'egitim',
      categoryLabel: 'STEM & Eğitim',
      badgeClass: 'text-bg-warning',
      price: '790 TL',
      origin: 'Ankara Ar-Ge Merkezi',
      warranty: '1 Yıl Güncelleme',
      image: './assets/products/ogretmen-mufredat-paketi.png',
      alt: 'Ciltli Türkçe müfredat klasörü, doğa kartları ve ahşap USB bellek seti',
      whatItDoes:
        'Öğretmenlerin ekstra hazırlık yüküne girmeden sınıfta iklim okuryazarlığı ve veri bilimi derslerini işlemesini kolaylaştırır.',
      howItWorks:
        'MEB kazanımlarına uygun 24 haftalık ders planları, çalışma kağıtları ve sunumlar hem ciltli klasör hem de internetsiz ahşap USB bellek içinde sınıf bilgisayarına takıldığı anda açılır.',
      boxContents: '24 haftalık ciltli öğretmen klasörü, 50’li ekoloji atölye kart destesi ve 32 GB ahşap USB bellek.',
      specs: [
        'MEB kazanımlarıyla uyumlu 24 haftalık hazır slayt ve etkinlik',
        '50+ ölçme-değerlendirme rubriği ve sınıf içi quiz bankası',
        'İnternet gerektirmeyen ahşap USB + dijital bulut yedek erişimi',
        '1 eğitim yılı boyunca ücretsiz yeni veri ve etkinlik güncellemesi'
      ],
      productionNote: 'Ankara ODTÜ Teknokent’teki eğitimcilerimiz tarafından 40+ öğretmenle birlikte hazırlanmıştır.'
    },
    {
      indexNum: '09',
      id: 'kampus-karbon-lisans',
      name: 'Kampüs KarbonPusula Analitik Yazılım Lisansı',
      category: 'yazilim',
      categoryLabel: 'Yazılım & Veri',
      badgeClass: 'text-bg-primary',
      price: '3.490 TL / Yıl',
      origin: 'Ankara ODTÜ Teknokent',
      warranty: '%99,9 SLA & Destek',
      image: './assets/products/kampus-karbon-lisans.png',
      alt: 'Kampüs KarbonPusula enerji ve karbon takip paneli tablet görünümü ve lisans kartı',
      whatItDoes:
        'Okul, belediye veya kampüs binalarının elektrik, su ve ısınma faturalarından ne kadar karbon ürettiğini tek ekranda takip ettirir.',
      howItWorks:
        'Yüklenen faturaları OCR ile otomatik okur; bilgisayar laboratuvarı gibi yüksek tüketimli işleri şebekede güneş ve rüzgar enerjisinin bol olduğu saatlere planlayarak tasarruf sağlar.',
      boxContents: 'Yıllık kurum lisans anahtarı kartı, 25 kullanıcı hesabı ve PDF hızlı başlangıç rehberi.',
      specs: [
        'Otomatik fatura OCR okuma ve aylık karbon hesaplama motoru',
        'Yeşil şebeke saatine göre akıllı iş yükü zamanlayıcısı',
        'Tek tıkla aylık PDF enerji, su ve sıfır atık raporu üretimi',
        '25 öğretmen, öğrenci kulübü ve yönetici hesabı dahil'
      ],
      productionNote: 'Ankara bulut ekibimizce geliştirilir; satın alma sonrası aynı gün aktivasyon sağlanır.'
    }
  ];

  const PRODUCT_MAP = new Map(SHOWCASE_PRODUCTS.map((item) => [item.id, item]));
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
      // Ignore restricted storage errors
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

  /* -------------------------------------------------------------------------
   * 1. Theme Sync (Shared localStorage key with index.html & magaza.html)
   * ---------------------------------------------------------------------- */
  function initShowcaseTheme() {
    const htmlEl = document.documentElement;
    const toggleBtn = byId('showcaseThemeToggleBtn');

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

    const savedTheme = safeStorageGet(THEME_STORAGE_KEY);
    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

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

  /* -------------------------------------------------------------------------
   * 2. Smooth Scroll, Mobile Nav Auto-Close & Back-to-Top
   * ---------------------------------------------------------------------- */
  function initShowcaseNavAndScroll() {
    const navbar = byId('showcaseNavbar');
    const navCollapse = byId('showcaseNavCollapse');
    const backToTopBtn = byId('showcaseBackToTopBtn');

    const normalizedPathname = (window.location && window.location.pathname ? window.location.pathname : '/tanitim')
      .replace(/\/+$/, '')
      .replace(/\.html$/i, '') || '/';
    if (navCollapse && normalizedPathname === '/tanitim') {
      navCollapse.querySelectorAll('.nav-link[href="./tanitim.html"]').forEach((link) => {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      });
    }
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function smoothScrollTo(targetEl) {
      if (!targetEl) return;
      const offset = (navbar ? navbar.offsetHeight : 0) + 12;
      const top = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - offset);
      window.scrollTo({
        top,
        behavior: prefersReduced ? 'auto' : 'smooth'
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
      smoothScrollTo(targetEl);

      if (navCollapse && navCollapse.classList.contains('show')) {
        if (window.bootstrap && typeof window.bootstrap.Collapse === 'function') {
          window.bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false }).hide();
        } else {
          navCollapse.classList.remove('show');
        }
      }
    });

    if (backToTopBtn) {
      const updateBackToTop = () => {
        const y = window.scrollY || window.pageYOffset || 0;
        backToTopBtn.classList.toggle('d-none', y <= 320);
      };
      window.addEventListener('scroll', updateBackToTop, { passive: true });
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      });
      updateBackToTop();
    }
  }

  /* -------------------------------------------------------------------------
   * 3. Showcase Grid, Category Filter & Detail Lightbox Modal
   * ---------------------------------------------------------------------- */
  function initShowcaseGallery() {
    const gridEl = byId('showcaseGrid');
    const countEl = byId('showcaseCount');
    const filterButtons = Array.from(document.querySelectorAll('[data-showcase-cat]'));

    const modalEl = byId('showcaseDetailModal');
    const modalImgEl = byId('showcaseModalImg');
    const modalCatEl = byId('showcaseModalCategory');
    const modalTitleEl = byId('showcaseModalTitle');
    const modalLeadEl = byId('showcaseModalLead');
    const modalStoryEl = byId('showcaseModalStory');
    const modalMetaEl = byId('showcaseModalMeta');
    const modalSpecsEl = byId('showcaseModalSpecs');
    const modalPriceEl = byId('showcaseModalPrice');
    const modalBuyLinkEl = byId('showcaseModalBuyLink');

    if (!gridEl) return;

    let activeCategory = 'all';

    const CATEGORY_FALLBACK_ICONS = {
      sensor: 'bi-soundwave',
      egitim: 'bi-mortarboard-fill',
      enerji: 'bi-sun-fill',
      yazilim: 'bi-cloud-check-fill'
    };

    function bindShowcaseImageFallbacks() {
      gridEl.querySelectorAll('img.showcase-img').forEach((img) => {
        img.onerror = () => {
          if (img.dataset.fallbackApplied === 'true') return;
          img.dataset.fallbackApplied = 'true';
          const iconClass = img.getAttribute('data-fallback-icon') || 'bi-box-seam';
          img.classList.add('d-none');
          const parent = img.parentElement;
          if (parent && !parent.querySelector('.showcase-img-fallback')) {
            const fallback = document.createElement('div');
            fallback.className = 'showcase-img-fallback d-flex align-items-center justify-content-center w-100 h-100 text-emeraldGlow';
            fallback.innerHTML = `<i class="bi ${escapeHtml(iconClass)} display-3" aria-hidden="true"></i>`;
            parent.appendChild(fallback);
          }
        };
      });
    }

    function renderGrid(animateCards = true) {
      const items =
        activeCategory === 'all'
          ? SHOWCASE_PRODUCTS
          : SHOWCASE_PRODUCTS.filter((item) => item.category === activeCategory);

      if (countEl) {
        countEl.textContent = `${items.length} ürün sergileniyor`;
      }

      gridEl.innerHTML = items
        .map((item, idx) => {
          const animClass = animateCards ? ' card-filter-enter' : '';
          const animStyle = animateCards ? ` style="animation-delay: ${idx * 45}ms"` : '';
          const loadingAttr = idx < 2 ? 'eager' : 'lazy';
          const specsHtml = item.specs
            .map(
              (spec) =>
                `<li><i class="bi bi-check2-circle text-emeraldGlow" aria-hidden="true"></i><span>${escapeHtml(spec)}</span></li>`
            )
            .join('');

          return `
            <div class="col-md-6 col-xl-4">
              <article class="card showcase-card border-0 shadow-sm h-100 d-flex flex-column overflow-hidden${animClass}"${animStyle}>
                <div class="showcase-img-wrap position-relative overflow-hidden">
                  <img
                    src="${escapeHtml(item.image)}"
                    alt="${escapeHtml(item.alt)}"
                    data-fallback-icon="${escapeHtml(CATEGORY_FALLBACK_ICONS[item.category] || 'bi-box-seam')}"
                    loading="${loadingAttr}"
                    decoding="async"
                    class="showcase-img w-100 h-100 d-block"
                  >
                  <div class="showcase-img-badges position-absolute top-0 start-0 p-3 d-flex align-items-center gap-2">
                    <span class="showcase-index-pill badge rounded-pill font-monospace">${escapeHtml(item.indexNum)}</span>
                    <span class="badge rounded-pill ${escapeHtml(item.badgeClass)}">${escapeHtml(item.categoryLabel)}</span>
                  </div>
                </div>

                <div class="card-body p-4 d-flex flex-column flex-grow-1">
                  <div class="showcase-tech-badges d-flex flex-wrap gap-2 mb-2">
                    <span class="badge rounded-pill text-bg-light border">${escapeHtml(item.origin)}</span>
                    <span class="badge rounded-pill text-bg-light border">${escapeHtml(item.warranty)}</span>
                  </div>

                  <h3 class="h5 fw-bold mb-3">${escapeHtml(item.name)}</h3>

                  <div class="showcase-copy-block mb-3">
                    <div class="small fw-bold text-emeraldGlow mb-1">Ne İşe Yarar?</div>
                    <p class="small text-body-secondary mb-2">${escapeHtml(item.whatItDoes)}</p>
                    <div class="small fw-bold text-solar mb-1">Sahada Nasıl Çalışır?</div>
                    <p class="small text-body-secondary mb-2">${escapeHtml(item.howItWorks)}</p>
                    <div class="showcase-box-contents small">
                      <span class="fw-bold d-block mb-1"><i class="bi bi-box-seam me-1 text-emeraldGlow" aria-hidden="true"></i>Kutu / Paket İçeriği</span>
                      <span class="text-body-secondary">${escapeHtml(item.boxContents)}</span>
                    </div>
                  </div>

                  <ul class="showcase-story-list list-unstyled small mb-4">${specsHtml}</ul>

                  <div class="pt-3 mt-auto border-top d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <div>
                      <span class="d-block text-body-secondary" style="font-size: 0.78rem;">${escapeHtml(item.origin)}</span>
                      <strong class="h6 fw-bold text-emeraldGlow mb-0">${escapeHtml(item.price)}</strong>
                    </div>
                    <div class="d-flex gap-2">
                      <button
                        type="button"
                        class="btn btn-outline-success btn-sm rounded-pill px-3 fw-semibold"
                        data-open-showcase="${escapeHtml(item.id)}"
                      >
                        Yakından Gör
                      </button>
                      <a
                        href="./magaza.html#storeCatalog"
                        class="btn btn-success btn-sm rounded-pill px-3 fw-semibold"
                      >
                        Mağazada İncele
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          `;
        })
        .join('');
      bindShowcaseImageFallbacks();
    }

    function openShowcaseModal(productId) {
      const item = PRODUCT_MAP.get(productId);
      if (!item || !modalEl) return;

      if (modalImgEl) {
        modalImgEl.classList.remove('d-none');
        const oldFallback = modalImgEl.parentElement
          ? modalImgEl.parentElement.querySelector('.showcase-img-fallback')
          : null;
        if (oldFallback) oldFallback.remove();

        modalImgEl.onerror = () => {
          modalImgEl.classList.add('d-none');
          const parent = modalImgEl.parentElement;
          if (parent && !parent.querySelector('.showcase-img-fallback')) {
            const iconClass = CATEGORY_FALLBACK_ICONS[item.category] || 'bi-box-seam';
            const fallback = document.createElement('div');
            fallback.className = 'showcase-img-fallback d-flex align-items-center justify-content-center p-5 text-emeraldGlow';
            fallback.innerHTML = `<i class="bi ${escapeHtml(iconClass)} display-3" aria-hidden="true"></i>`;
            parent.appendChild(fallback);
          }
        };
        modalImgEl.setAttribute('src', item.image);
        modalImgEl.setAttribute('alt', item.alt);
      }
      if (modalCatEl) {
        modalCatEl.textContent = `${item.indexNum} • ${item.categoryLabel}`;
        modalCatEl.className = `badge rounded-pill mb-1 ${item.badgeClass}`;
      }
      if (modalTitleEl) modalTitleEl.textContent = item.name;
      if (modalLeadEl) modalLeadEl.textContent = item.whatItDoes;
      if (modalStoryEl) {
        modalStoryEl.textContent = `${item.howItWorks} ${item.productionNote} Kutu içeriği: ${item.boxContents}`;
      }
      if (modalMetaEl) {
        modalMetaEl.innerHTML = [
          `<span class="badge rounded-pill text-bg-light border">${escapeHtml(item.origin)}</span>`,
          `<span class="badge rounded-pill text-bg-light border">${escapeHtml(item.warranty)}</span>`,
          `<span class="badge rounded-pill text-bg-light border">Doğrudan Üreticiden</span>`
        ].join('');
      }
      if (modalSpecsEl) {
        modalSpecsEl.innerHTML = item.specs
          .map(
            (spec) =>
              `<li><i class="bi bi-check2-circle text-emeraldGlow me-2" aria-hidden="true"></i>${escapeHtml(spec)}</li>`
          )
          .join('');
      }
      if (modalPriceEl) modalPriceEl.textContent = item.price;
      if (modalBuyLinkEl) modalBuyLinkEl.setAttribute('href', './magaza.html#storeCatalog');

      if (window.bootstrap && typeof window.bootstrap.Modal === 'function') {
        window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-showcase-cat') || 'all';
        filterButtons.forEach((other) => {
          const isCurrent = other === btn;
          other.classList.toggle('active', isCurrent);
          other.classList.toggle('btn-success', isCurrent);
          other.classList.toggle('fw-semibold', isCurrent);
          other.classList.toggle('btn-outline-success', !isCurrent);
          other.setAttribute('aria-pressed', String(isCurrent));
        });
        renderGrid(true);
      });
    });

    gridEl.addEventListener('click', (event) => {
      const trigger =
        event.target instanceof Element ? event.target.closest('[data-open-showcase]') : null;
      if (!trigger) return;
      openShowcaseModal(trigger.getAttribute('data-open-showcase') || '');
    });

    renderGrid(false);
  }

  /* -------------------------------------------------------------------------
   * 4. Botanical Scroll-Reveal & Card Spotlight
   * ---------------------------------------------------------------------- */
  function initShowcaseMotion() {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && typeof window.IntersectionObserver === 'function') {
      const targets = [];
      ['.showcase-trust-card', '.showcase-stage-card', '#karsilastirma .card'].forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => {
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
            ? event.target.closest('.showcase-card, .showcase-stage-card')
            : null;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${Math.round(event.clientX - rect.left)}px`);
        card.style.setProperty('--my', `${Math.round(event.clientY - rect.top)}px`);
      });
    }
  }

  function bootstrapShowcase() {
    initShowcaseTheme();
    initShowcaseNavAndScroll();
    initShowcaseGallery();
    initShowcaseMotion();
  }

  if (document.readyState === 'complete') {
    bootstrapShowcase();
  } else {
    document.addEventListener('DOMContentLoaded', bootstrapShowcase);
  }
})();
