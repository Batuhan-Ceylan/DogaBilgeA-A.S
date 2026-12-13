# DoğaBilge AI A.Ş. — Doğa, Eğitim ve Yapay Zeka Web Platformu

Merhaba! Bu proje, **Doğa, Eğitim ve Yapay Zekanın Buna Olan Etkisi** temalı yarışma için hazırladığımız 3 sayfalık web sitesi ve e-ticaret prototipidir.

Amacımız sadece statik bir tanıtım sayfası yapmak değildi; ziyaretçinin simülatörle oynayabildiği, quiz çözebildiği, üretilen donanım kitlerinin görsellerini inceleyip mağaza tarafında sepete ekleyebildiği ve aklına takılanları dahili asistana sorabildiği çalışan bir arayüz kurmaktı.

---

## Sitede Neler Var?

Proje birbiriyle bağlantılı **3 ayrı sayfadan** oluşuyor:

1. **Ana Sayfa (`index.html`)**
   - **Karşılama & Etki Sayaçları:** Projeye genel bakış ve sayfa kaydırıldıkça artan saha istatistikleri.
   - **YZ Ekosistem & Eğitim Simülatörü:** Orman izleme, akıllı sulama ve eğitim erişimi kaydırıcılarını oynattıkça 5 yıllık (`t = 0–5`) doğrusal olmayan fonksiyon grafiği (lojistik S-eğrisi, doygunluk eğrisi ve CO₂ eğrisi) anında yeniden çiziliyor. Grafiğin üstünde fareyi gezdirdiğinizde o yıla ait `f(t)` değerlerini canlı görebiliyorsunuz.
   - **Projeler & Eğitim Modülleri:** Kategoriye göre filtrelenebilen ve arama yapılabilen 6 proje kartı + detay penceresi.
   - **Mini Bilgi Yarışması (Quiz):** Doğa ve yapay zeka üzerine 5 soruluk puanlı mini test.
   - **Konum & Yeşil Üretim Fabrikası:** Ankara ODTÜ Teknokent Ar-Ge ofisi ve Eskişehir OSB güneş enerjili üretim tesisi bilgileri, şematik harita ve ziyaret saatleri.
   - **Başvuru / İletişim Formu:** Rastgele tuşlamaları (`asdfgh`, `test test`, `12345` vb.) reddedip gerçekçi ad-soyad, e-posta ve anlamlı mesaj isteyen doğrulama sistemi.

2. **Ürün Tanıtım Vitrini (`tanitim.html`)**
   - Eskişehir tesisinde üretilen **9 ürünün** stüdyo ürün görselleriyle (`assets/products/`) sergilenmesi.
   - Kategori filtreleri (*Doğa Sensörleri*, *STEM & Eğitim*, *Yeşil Enerji*, *Yazılım & Veri*), yakın plan detay modalı, 3 aşamalı üretim hikayesi, 9 satırlık karşılaştırma tablosu ve saha kullanım senaryoları.

3. **Ticari Mağaza (`magaza.html`)**
   - **12 ürünlük katalog** ve her ürüne özel stüdyo görselleriyle genişletilmiş arama çubuğu, kategori, **Minimum & Maksimum Fiyat** aralığı, puan, ücretsiz kargo ve eko-sertifika filtreleri.
   - Tarayıcıda saklanan (`localStorage`) **Favoriler** ve **Sepet** çekmeceleri, `%15` indirim sağlayan **`DOGA15`** kupon kodu, 1.500 TL üzeri ücretsiz kargo hesabı ve **Kurumsal (B2B) Teklif** paketleri (`48.500 TL + KDV`, `142.000 TL + KDV`, `74.900 TL / Yıl`).

4. **Tüm Sayfalarda Ortak Özellikler**
   - **Aydınlık / Karanlık Mod (`Doğa Aydınlık` & `Gece Ormanı`):** Tema tercihi sayfalar arasında otomatik senkronize olur.
   - **Güvenli Türkçe Asistan (Chatbot):** Doğa, eğitim, yapay zeka, fabrika konumu ve mağaza sorularını yanıtlar; zararlı, riskli veya yönlendirme (prompt injection) içerikli soruları güvenlik filtresiyle reddeder.

---

## Klasör ve Dosya Yapısı

```text
doga-egitim-ai-web/
├── index.html                 # Ana sayfa (Simülatör, Projeler, Quiz, Konum, Form)
├── tanitim.html               # 9 ürünlük görselli tanıtım vitrini ve karşılaştırma
├── magaza.html                # 12 ürünlük ticari mağaza, sepet, favoriler ve B2B teklif
├── 404.html                   # Markaya özel aydınlık/karanlık uyumlu 404 hata sayfası
├── amplify.yml                # AWS Amplify Hosting derleme ayarları (dist/ çıktısı)
├── customHttp.yml             # Güvenlik (HSTS, X-Frame-Options vb.) ve CloudFront önbellek başlıkları
├── robots.txt                 # Arama motoru tarama izinleri ve sitemap adresi
├── sitemap.xml                # Ana sayfa, Tanıtım ve Mağaza sayfalarının site haritası
├── .gitignore                 # Geçici dist/, log ve sistem dosyalarını Git dışında tutar
├── assets/
│   └── products/              # 12 adet stüdyo ürün görseli (1280x800 PNG)
├── styles/
│   ├── custom.css             # Genel tema değişkenleri, tipografi, animasyonlar ve grafik stilleri
│   ├── tanitim.css            # Tanıtım sayfası vitrin ve tablo stilleri
│   ├── store.css              # Mağaza filtre, ürün kartı ve sepet çekmecesi stilleri
│   └── chatbot.css            # Yüzen sohbet penceresi stilleri
├── scripts/
│   ├── app.js                 # Ana sayfa etkileşimleri, fonksiyon grafiği, quiz ve form doğrulama
│   ├── tanitim.js             # Tanıtım galerisi, filtreleme ve detay modalı
│   ├── store.js               # Mağaza kataloğu, sepet/favori yönetimi, kupon ve B2B teklif formu
│   └── chatbot.js             # Türkçe asistan ve kritik/riskli soru güvenlik filtresi
└── README.md                  # Bu dosya
```

---

## Kullanılan Teknolojiler

Kurulum veya derleme adımı gerektirmeden her bilgisayarda kolayca açılabilmesi için saf web teknolojileri tercih edildi:

- **HTML5** — Semantik sayfa iskeleti
- **Bootstrap 5.3 & Bootstrap Icons** — Modal, çekmece (offcanvas), akordeon, toast bildirimleri ve ikonlar
- **Tailwind CSS (Play CDN)** — `preflight: false` ayarıyla Bootstrap ile çakışmadan hızlı yerleşim ve boşluk yardımcıları
- **Vanilla JavaScript (ES6)** — Hiçbir harici framework'e bağlı kalmadan tüm etkileşimler, SVG fonksiyon grafiği ve `localStorage` yönetimi
- **Google Fonts** — `Space Grotesk` (başlıklar) ve `Plus Jakarta Sans` (gövde metni)

---

## Bilgisayarınızda Nasıl Çalıştırırsınız?

Projede `npm install` veya derleme gerekmez. İki şekilde açabilirsiniz:

### 1. En Kolay Yol
Klasördeki `index.html` dosyasına çift tıklayıp tarayıcıda açın. Üst menüden **Tanıtım** ve **Mağaza** sayfalarına doğrudan geçebilirsiniz.

### 2. Yerel Sunucu ile Açmak (Önerilen)
Proje klasöründe terminal (PowerShell) açıp aşağıdaki komutu çalıştırın:

```powershell
python -m http.server 8000
```

Ardından tarayıcıda şu adrese gidin:
- Ana Sayfa: `http://localhost:8000/index.html`
- Tanıtım: `http://localhost:8000/tanitim.html`
- Mağaza: `http://localhost:8000/magaza.html`

---

## AWS Amplify ile Yayına Alma (Deploy)

Proje, hiçbir Node.js / `npm` derleme adımı gerektirmeden **AWS Amplify Hosting** üzerinde doğrudan yayınlanacak şekilde hazırlanmıştır.

### 1. GitHub Üzerinden Tek Tıkla Yayına Alma
1. [AWS Amplify Console](https://console.aws.amazon.com/amplify/) ekranını açın ve **Create new app** → **GitHub** seçeneğini seçin.
2. Repo olarak **`Batuhan-Ceylan/DogaBilgeA-A.S`**, dal (branch) olarak **`main`** dalını seçin.
3. Amplify, repo kökündeki **`amplify.yml`** dosyasını otomatik olarak algılar. Ek bir ayar değiştirmeden **Next** → **Save and deploy** adımıyla birkaç dakika içinde HTTPS adresinizle yayına alabilirsiniz.

### 2. Amplify Tarafından Otomatik Tanınan Yapılandırma Dosyaları
- **`amplify.yml`:** Derleme sırasında geçici bir `dist/` klasörü oluşturur; HTML sayfalarını (`index.html`, `tanitim.html`, `magaza.html`, `404.html`, `robots.txt`, `sitemap.xml`) ve klasörleri (`assets/`, `styles/`, `scripts/`) buraya kopyalar. `npm` bağımlılığı olmadığı için derleme hatası yaşanmaz.
- **`customHttp.yml`:** CloudFront dağıtımına güvenlik ve önbellek başlıklarını otomatik uygular:
  - Tüm yollar (`**/*`) için `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy` ve `Permissions-Policy` güvenlik başlıkları eklenir.
  - `/assets/**` altındaki 12 ürün görseli, stil ve script dosyaları 1 yıl (`max-age=31536000, immutable`) boyunca hızlı önbelleklenir; `**/*.html` sayfaları ise her ziyarette güncel kalması için `max-age=0, must-revalidate` olarak sunulur.

### 3. İsteğe Bağlı 404 Yönlendirmesi ve Temiz URL Desteği
- Amplify Console → **Hosting** → **Rewrites and redirects** bölümüne şu kuralı eklerseniz, var olmayan veya iç içe yazılmış adreslerde markalı **`404.html`** sayfası gösterilir:
  - **Source address:** `/<*>`
  - **Target address:** `/404.html`
  - **Type:** `404 (Rewrite)`
- Site içi tema senkronu ve menü vurguları hem `.html` uzantılı adreslerde (`/magaza.html`, `/tanitim.html`) hem de Amplify temiz URL'lerinde (`/`, `/magaza`, `/tanitim`) sorunsuz çalışır.

### 4. Hosting ve SEO İçin Eklenen Kök Dosyalar
- **`404.html`:** Yanlış adrese girildiğinde Aydınlık/Karanlık temaya uyumlu, Ana Sayfa, Tanıtım ve Mağaza'ya dönüş butonları sunan Türkçe hata sayfası (iç içe URL'lerde bozulmaması için kök-göreli `/styles/custom.css` kullanır).
- **`.gitignore`:** Amplify derleme çıktısı olan `dist/` klasörünün ve işletim sistemi/günlük dosyalarının (`Thumbs.db`, `.DS_Store`, `*.log`, `.env*`) Git'e yüklenmesini engeller.
- **`robots.txt` & `sitemap.xml`:** Arama motorlarının `index.html`, `tanitim.html` ve `magaza.html` sayfalarını doğru şekilde dizine eklemesini sağlar.

---

## Küçük Düzenlemeler Yapmak İsterseniz

- **Ürün eklemek veya fiyat güncellemek:** `scripts/store.js` içindeki `PRODUCTS` dizisini, tanıtım tarafında ise `scripts/tanitim.js` içindeki `SHOWCASE_PRODUCTS` dizisini düzenleyebilirsiniz.
- **Kurumsal paket fiyatlarını değiştirmek:** `magaza.html` içindeki `#kurumsalPaketler` bölümünde hem görünen fiyatı hem de buton üzerindeki `data-quote-price` değerini güncellemeniz yeterli.
- **Tema renklerini değiştirmek:** `styles/custom.css` dosyasının en üstündeki `:root` (aydınlık mod) ve `html.dark` (karanlık mod) renk değişkenlerini düzenleyebilirsiniz.
- **Chatbot cevaplarını genişletmek:** `scripts/chatbot.js` içindeki `KNOWLEDGE_BASE` listesine yeni soru-cevap bloğu ekleyebilirsiniz.

---

Geliştirme ve test süreçleriyle ilgili öneri ya da katkılarınız için issue açabilir veya pull request gönderebilirsiniz.
