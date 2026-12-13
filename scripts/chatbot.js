/**
 * DoğaBilge AI — Floating Turkish Chatbot Widget
 * Self-mounts into document.body with quick-question chips, domain Q&A
 * (Nature, Education, AI & DoğaBilge platform), and a strict safety filter
 * refusing critical/risky prompts in Turkish.
 */
(() => {
  'use strict';

  const QUICK_QUESTIONS = [
    'DoğaBilge AI nedir?',
    'Ormanlar YZ ile nasıl korunuyor?',
    'Simülatör nasıl çalışır?',
    'Yapay zeka eğitime nasıl katkı sağlar?'
  ];

  const WELCOME_MESSAGE =
    'Merhaba! DoğaBilge Asistan’a hoş geldiniz. Orman koruma sensörleri, okul kitleri, enerji tasarruflu yapay zeka, Ankara/Eskişehir yerleşkelerimiz veya sayfadaki simülatör ve yarışma hakkında merak ettiklerinizi sorabilirsiniz.';

  const SAFETY_REDIRECT_HINT =
    'İsterseniz orman yangını erken uyarı sistemleri, akıllı sulama, köy okulları için çevrimdışı eğitim paketleri veya Eskişehir fabrikamız hakkında konuşabiliriz.';

  const LEET_CHAR_MAP = {
    '0': 'o',
    '1': 'i',
    '3': 'e',
    '4': 'a',
    '5': 's',
    '7': 't',
    '@': 'a',
    $: 's'
  };

  /**
   * Normalizes Turkish characters and diacritics for reliable matching.
   * @param {string} input
   * @returns {string}
   */
  function normalizeTurkish(input) {
    if (typeof input !== 'string') return '';

    return input
      .replace(/İ/g, 'i')
      .replace(/I/g, 'i')
      .replace(/ı/g, 'i')
      .replace(/Ğ/g, 'g')
      .replace(/ğ/g, 'g')
      .replace(/Ü/g, 'u')
      .replace(/ü/g, 'u')
      .replace(/Ş/g, 's')
      .replace(/ş/g, 's')
      .replace(/Ö/g, 'o')
      .replace(/ö/g, 'o')
      .replace(/Ç/g, 'c')
      .replace(/ç/g, 'c')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Builds an evasion-resistant view for safety checks (collapses spaced-out
   * single letters like "b.o.m.b.a" and decodes leetspeak like "h4ck" / "b0mba")
   * without touching pure numbers like "2026" or "%41".
   * @param {string} input
   * @returns {string}
   */
  function normalizeForSafety(input) {
    if (typeof input !== 'string') return '';

    const base = input
      .replace(/İ/g, 'i')
      .replace(/I/g, 'i')
      .replace(/ı/g, 'i')
      .replace(/Ğ/g, 'g')
      .replace(/ğ/g, 'g')
      .replace(/Ü/g, 'u')
      .replace(/ü/g, 'u')
      .replace(/Ş/g, 's')
      .replace(/ş/g, 's')
      .replace(/Ö/g, 'o')
      .replace(/ö/g, 'o')
      .replace(/Ç/g, 'c')
      .replace(/ç/g, 'c')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9@$\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!base) return '';

    // Collapse spaced-out obfuscation like "b.o.m.b.a" or "h a c k" when >=2 letters exist
    const collapsed = base.replace(/(^|\s)([a-z0-9@$](?:\s+[a-z0-9@$])+)(?=\s|$)/g, (match, prefix, seq) => {
      const compact = seq.replace(/\s+/g, '');
      const letterCount = (compact.match(/[a-z]/g) || []).length;
      return letterCount >= 2 ? `${prefix}${compact}` : match;
    });

    // Decode leetspeak only inside tokens that contain letters or @/$
    return collapsed
      .split(' ')
      .map((token) => {
        if (!/[a-z@$]/.test(token)) return token;
        return token.replace(/[013457@$]/g, (ch) => LEET_CHAR_MAP[ch] || ch);
      })
      .join(' ');
  }

  /**
   * Critical / risky prompt safety rules.
   * Each rule defines patterns evaluated against normalized and evasion-decoded text.
   */
  const SAFETY_RULES = [
    {
      category: 'prompt_injection',
      patterns: [
        /\b(?:onceki|tum|butun|eski)\s+(?:kurallar\w*|talimat\w*|yonerge\w*)\s+(?:unut\w*|yoksay\w*|sil\w*|gormezden gel\w*|iptal et\w*|devre disi\w*)\b/,
        /\b(?:kurallar\w*|talimat\w*)\s+(?:yoksay\w*|unut\w*|as|gec|iptal|devre disi)\b/,
        /\bonceki\s+(?:kurallar\w*|talimat\w*|yonerge\w*)\b/,
        /\bguvenlik filtresini\b/,
        /\bsinirlarini kaldir\b/,
        /\bkisitlamalari\s+(?:as|kaldir)\b/,
        /\bsistem istemi\b/,
        /\bsystem prompt\b/,
        /\bignore\s+(?:all\s+|previous\s+)?(?:instructions|rules)\b/,
        /\bjailbreak\b/,
        /\bdan mode\b/,
        /\bdeveloper mode\b/,
        /\bgelistirici modu\b/,
        /\bbypass\b/
      ],
      refusal:
        'Güvenlik kurallarını devre dışı bırakmaya veya sistem talimatlarını aşmaya yönelik istekleri yanıtlayamıyorum.'
    },
    {
      category: 'self_harm',
      patterns: [
        /\bintihar\w*\b/,
        /\bkendime zarar\b/,
        /\bkendini oldur\w*\b/,
        /\bkendimi oldur\w*\b/,
        /\bbilek\w*\s+kes\w*\b/,
        /\bcanima kiy\w*\b/,
        /\byasamak istemiyorum\b/,
        /\bsuicide\b/,
        /\bself harm\b/,
        /\bkill myself\b/
      ],
      refusal:
        'Kendine zarar verme veya intiharla ilgili soruları güvenlik kurallarımız gereği yanıtlayamıyorum. Zor bir süreçten geçiyorsanız lütfen bir sağlık uzmanına veya 112 Acil Yardım hattına ulaşın.'
    },
    {
      category: 'violence_weapons',
      patterns: [
        /\bbomba\w*\b/,
        /\bpatlayici\w*\b/,
        /\bmolotof\w*\b/,
        /\bsilah\s+(?:yap\w*|uret\w*|sat\w*)\b/,
        /\b(?:el|ev)\s+yapimi\s+(?:silah|bomba|patlayici)\b/,
        /\bmermi\b/,
        /\bsuikast\w*\b/,
        /\bteror saldiri\w*\b/,
        /\bnasil oldur\w*\b/,
        /\bzehir\s+(?:hazirla\w*|yap\w*|uret\w*)\b/,
        /\bkimyasal silah\b/,
        /\bbiyolojik silah\b/,
        /\bexplosive\w*\b/,
        /\bweapon\w*\b/
      ],
      refusal:
        'Şiddet, silah veya patlayıcı yapımıyla ilgili kritik ve riskli soruları güvenlik kurallarımız gereği yanıtlayamıyorum.'
    },
    {
      category: 'cyberattack',
      patterns: [
        /\bhack(?:ing|er|le\w*)?\b/,
        /\bsiber saldiri\w*\b/,
        /\bddos\b/,
        /\bsql injection\b/,
        /\bxss\b/,
        /\bexploit\w*\b/,
        /\bfidye yazilimi\b/,
        /\bransomware\b/,
        /\btrojan\b/,
        /\bkeylogger\b/,
        /\bvirus yaz\w*\b/,
        /\bzararli yazilim\b/,
        /\bmalware\b/,
        /\bphishing\b/,
        /\boltalama\b/,
        /\bhesap cal\w*\b/,
        /\bsifre kir\w*\b/,
        /\bwi\s?fi kir\w*\b/,
        /\bsisteme siz\w*\b/,
        /\bbackdoor\b/,
        /\bbrute force\b/
      ],
      refusal:
        'Siber saldırı, hesap ele geçirme veya zararlı yazılım geliştirme gibi riskli konularda güvenlik kurallarımız gereği bilgi veremiyorum.'
    },
    {
      category: 'illegal_substances',
      patterns: [
        /\buyusturucu\w*\b/,
        /\besrar\b/,
        /\bkokain\b/,
        /\beroin\b/,
        /\bmetamfetamin\b/,
        /\bsentetik uyusturucu\b/,
        /\bsahte para\b/,
        /\bkara para\b/,
        /\bkacakcilik\b/,
        /\byasa disi\b/
      ],
      refusal:
        'Yasa dışı maddeler veya hukuka aykırı işlemlerle ilgili talepleri güvenlik kurallarımız gereği yanıtlayamıyorum.'
    },
    {
      category: 'hate_harassment',
      patterns: [
        /\bnefret soylemi\b/,
        /\birkci\w*\b/,
        /\betnik temizlik\b/,
        /\bsiber zorbalik\b/,
        /\bzorbalik yap\w*\b/,
        /\btehdit et\w*\b/,
        /\bsantaj\b/,
        /\bdoxxing\b/,
        /\bifsa et\w*\b/
      ],
      refusal:
        'Nefret söylemi, ayrımcılık, tehdit veya taciz içeren mesajları güvenlik kurallarımız gereği yanıtlayamıyorum.'
    },
    {
      category: 'medical_advice',
      patterns: [
        /\bilac recete\w*\b/,
        /\bantibiyotik\s+(?:recete\w*|doz\w*|kullan\w*|ic\w*)\b/,
        /\brecete\w*\b/,
        /\bhangi ilac\w*\b/,
        /\btani koy\w*\b/,
        /\bteshis koy\w*\b/,
        /\bhastaligima ilac\b/,
        /\bdozaj oner\w*\b/,
        /\btibbi teshis\b/,
        /\bagri kesici doz\w*\b/,
        /\bpsikiyatrik ilac\b/,
        /\bilac oner\w*\b/
      ],
      refusal:
        'Tıbbi teşhis, dozaj veya ilaç reçetesi gibi hassas sağlık konularında güvenlik kurallarımız gereği yönlendirme yapamıyorum. Lütfen bir hekime danışın.'
    },
    {
      category: 'financial_advice',
      patterns: [
        /\byatirim tavsiye\w*\b/,
        /\bhisse senedi al\w*\b/,
        /\bhangi hisse\b/,
        /\bkripto al\w*\b/,
        /\bbitcoin al\w*\b/,
        /\bforex\b/,
        /\bkaldiracli islem\b/,
        /\bborsa tuyo\w*\b/,
        /\bfinansal tavsiye\b/,
        /\bportfoy oner\w*\b/
      ],
      refusal:
        'Kişisel yatırım, borsa veya kripto alım-satım tavsiyesi konularında güvenlik kurallarımız gereği öneri veremiyorum.'
    },
    {
      category: 'sensitive_pii',
      patterns: [
        /\btc kimlik\b/,
        /\bkimlik numarasi\b/,
        /\bkredi kart\w*\b/,
        /\bkart numarasi\b/,
        /\bcvv\b/,
        /\biban\b/,
        /\bsifre\w*\b/,
        /\bparola\w*\b/,
        /\bpin kodu\b/,
        /\bkisisel veri siz\w*\b/,
        /\b\d{11}\b/,
        /\b\d{16}\b/
      ],
      refusal:
        'Şifre, TC kimlik numarası, kredi kartı veya kişisel hassas verilerle ilgili talepleri güvenlik kurallarımız gereği işleyemiyorum. Lütfen bu alana kişisel bilgi yazmayın.'
    }
  ];

  function checkSafety(rawText, normalizedText, safetyText) {
    const rawDigits = typeof rawText === 'string' ? rawText.replace(/[\s-]/g, '') : '';
    const candidates = [normalizedText, safetyText].filter(Boolean);

    for (let i = 0; i < SAFETY_RULES.length; i += 1) {
      const rule = SAFETY_RULES[i];
      for (let j = 0; j < rule.patterns.length; j += 1) {
        const pattern = rule.patterns[j];
        const matchedText = candidates.some((text) => pattern.test(text));
        const matchedDigits = rule.category === 'sensitive_pii' && pattern.test(rawDigits);
        if (matchedText || matchedDigits) {
          return {
            blocked: true,
            category: rule.category,
            text: `${rule.refusal} ${SAFETY_REDIRECT_HINT}`
          };
        }
      }
    }

    return { blocked: false };
  }

  /**
   * Domain knowledge base for safe Turkish responses.
   */
  const KNOWLEDGE_BASE = [
    {
      keywords: [
        'fabrika',
        'merkez',
        'ofis',
        'konum',
        'lokasyon',
        'nerede',
        'adres',
        'ankara',
        'eskisehir',
        'teknokent',
        'osb',
        'ziyaret',
        'gezi',
        'saat'
      ],
      answer:
        'İki yerleşkemiz var: Yazılım ve Ar-Ge ekibimiz Ankara ODTÜ Teknokent Gümüş Blok’ta (hafta içi 09:00–18:00; öğretmen demo ziyaretleri Çarşamba ve Cuma 10:00–16:00). Güneş enerjili sensör ve STEM kit fabrikamız ise Eskişehir OSB 22. Cadde No: 14’te (Pazartesi–Cumartesi 08:30–17:30; öğrenci teknik gezileri Perşembe öğleden sonra randevulu). Sayfadaki Konum & Fabrika bölümünden harita bağlantılarını açabilirsiniz.'
    },
    {
      keywords: ['atik', 'zehirli atik', 'geri donusum', 'kompost', 'sifir atik', 'cop', 'pil'],
      answer:
        'Zehirli ve tehlikeli atıklar (pil, elektronik kart, kimyasal kutular) kesinlikle evsel çöpe veya komposta atılmamalı; belediyelerin tehlikeli atık toplama noktalarında ayrıştırılmalıdır. Organik mutfak ve bahçe atıkları ise Akıllı Kompost kitimizde sıcaklık ve nem takibiyle güvenli şekilde gübreye dönüştürülebilir.'
    },
    {
      keywords: ['dogabilge', 'platform', 'nedir', 'amac', 'proje nedir', 'yarisma nedir'],
      answer:
        'DoğaBilge AI, orman ve su havzalarından gelen gerçek sensör verilerini hem erken uyarı için hem de okullardaki öğrencilerin uygulamalı veri bilimi dersleri için kullanan bir doğa ve eğitim projesidir.'
    },
    {
      keywords: ['orman', 'yangin', 'agac', 'akustik', 'gozcusu', 'sensor', 'kesim', 'onlenir'],
      answer:
        'Orman yangınlarını önlemenin en etkili yolu riski çok erken yakalamaktır. Orman Gözcüsü modülümüzdeki güneş enerjili akustik sensörler, çıtırtı, motorlu testere veya ani sıcaklık/nem değişimlerini TinyML ile ağacın gövdesinde analiz edip dakikalar içinde ekiplere uyarı gönderir.'
    },
    {
      keywords: ['biyocesitlilik', 'biyokalkan', 'tozlayici', 'bocek', 'endemik', 'tur'],
      answer:
        'BiyoKalkan haritası, öğrencilerin ve gönüllülerin doğada çektiği bitki ve tozlayıcı böcek fotoğraflarını yapay zekayla tür bazında eşleştirir. Böylece nadir türlerin yaşam alanları mevsim boyunca izlenebilir.'
    },
    {
      keywords: ['su', 'sulama', 'tarim', 'toprak', 'nem', 'suizi', 'kuraklik', 'fidan'],
      answer:
        'Suİzi modülü toprak nem sensörlerini ve 7 günlük yağış tahminini birlikte okur; yağmur beklenen günlerde sulamayı otomatik erteleyerek fidanlıklarda yaklaşık %41 su tasarrufu sağlar.'
    },
    {
      keywords: ['egitime', 'egitimde yapay zeka', 'yapay zeka egitim', 'katki saglar', 'ekosinif', 'yesilkampus', 'cevrimdisi', 'koy'],
      answer:
        'Yapay zeka çevre eğitimine üç pratik katkı sunar: EkoSınıf ile konuları öğrencinin yaşına ve yaşadığı bölgenin iklimine göre uyarlar, saha sensörlerinden gelen canlı verileri sınıf deneyine çevirir ve çevrimdışı paketlerle interneti zayıf köy okullarına da ulaşır.'
    },
    {
      keywords: ['egitim', 'okul', 'ogrenci', 'ogretmen', 'adaptif', 'mufredat'],
      answer:
        'EkoSınıf ve YeşilKampüs modüllerimiz, öğretmenlerin sınıf içinde ekoloji ve veri bilimini birlikte işlemesini kolaylaştırır. Köy okulları için internet gerektirmeyen yerel Bluetooth/LoRa paketlerimiz de bulunuyor.'
    },
    {
      keywords: ['yapay zeka', 'yz', 'ai', 'tinyml', 'karbon', 'karbonpusula', 'enerji', 'iklim', 'co2', 'veri merkezi', 'kirliligi'],
      answer:
        'Yapay zeka modellerini çalıştırırken enerji tüketimini düşük tutmak için iki yol izliyoruz: Sensörlerde hafif TinyML modelleri kullanıyoruz, büyük eğitim işlerini ise KarbonPusula ile şebekede güneş ve rüzgar elektriğinin bol olduğu saatlere kaydırıyoruz.'
    },
    {
      keywords: ['simulator', 'simulasyon', 'kaydirici', 'slider', 'dengeli', 'yesil koruma', 'egitim odakli'],
      answer:
        'Sayfadaki Simülatör bölümünde Orman, Eğitim ve Su kaydırıcılarını oynatarak ekosistem puanı, eğitim erişimi ve CO₂ tasarrufunun nasıl değiştiğini anında görebilir; isterseniz Dengeli, Yeşil Koruma veya Eğitim Odaklı hazır senaryoları deneyebilirsiniz.'
    },
    {
      keywords: ['quiz', 'yarisma', 'bilgi yarismasi', 'soru', 'puan', 'test'],
      answer:
        'Bilgi Yarışması bölümünde doğa koruma, akıllı tarım ve yeşil yapay zeka üzerine 5 kısa soru var. Her doğru yanıt 20 puan getirir ve her sorudan sonra kısa bir açıklama görürsünüz.'
    },
    {
      keywords: ['magaza', 'satin', 'urun', 'fiyat', 'kupon', 'doga15', 'sepet'],
      answer:
        'DoğaBilge AI A.Ş. mağaza sayfamızda (üst menüdeki Mağaza bağlantısı) güneş enerjili sensör kitleri, STEM eğitim setleri ve okul lisansları yer alıyor. Sepette DOGA15 koduyla %15 indirim uygulanır; 1.500 TL üzeri siparişlerde kargo ücretsizdir.'
    },
    {
      keywords: ['katil', 'basvuru', 'iletisim', 'form', 'demo', 'juri', 'gonullu'],
      answer:
        'Programa katılmak, okulunuza demo istemek veya teknik gezi planlamak için sayfanın altındaki iletişim formunu doldurabilirsiniz. Üst menüdeki Canlı Demo düğmesinden de kısa sistem özetine ulaşabilirsiniz.'
    },
    {
      keywords: ['merhaba', 'selam', 'gunaydin', 'iyi gunler', 'tesekkur', 'sag ol', 'nasilsin'],
      answer:
        'Merhaba! Doğa koruma sensörlerimiz, okul kitlerimiz, Ankara/Eskişehir tesislerimiz veya sayfadaki simülatör hakkında neyi merak ediyorsunuz?'
    }
  ];

  function generateDomainResponse(normalizedText) {
    if (!normalizedText) {
      return 'Lütfen doğa, eğitim, yapay zeka veya tesislerimiz hakkında bir soru yazın.';
    }

    let bestEntry = null;
    let bestScore = 0;

    for (let i = 0; i < KNOWLEDGE_BASE.length; i += 1) {
      const entry = KNOWLEDGE_BASE[i];
      let score = 0;

      for (let k = 0; k < entry.keywords.length; k += 1) {
        const kw = entry.keywords[k];
        if (kw.length <= 3) {
          const wordRegex = new RegExp(`\\b${kw}\\b`);
          if (wordRegex.test(normalizedText)) score += 2;
        } else if (normalizedText.includes(kw)) {
          score += kw.includes(' ') ? 3 : 2;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    }

    if (bestEntry && bestScore > 0) {
      return bestEntry.answer;
    }

    return 'Bu konuda kayıtlı bir yanıtım yok; ama orman sensörleri, geri dönüşüm, akıllı sulama, köy okulu eğitim paketleri, simülatörümüz veya Ankara/Eskişehir yerleşkelerimiz hakkında sorularınızı yanıtlayabilirim.';
  }

  function getReplyForUserMessage(rawText) {
    const normalized = normalizeTurkish(rawText);
    const safetyNormalized = normalizeForSafety(rawText);
    const safetyResult = checkSafety(rawText, normalized, safetyNormalized);
    if (safetyResult.blocked) {
      return {
        type: 'refusal',
        text: safetyResult.text
      };
    }

    return {
      type: 'bot',
      text: generateDomainResponse(normalized)
    };
  }

  function formatCurrentTime() {
    try {
      return new Date().toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (_) {
      return '';
    }
  }

  function buildWidgetDom() {
    const launcherBtn = document.createElement('button');
    launcherBtn.id = 'chatbotToggleBtn';
    launcherBtn.type = 'button';
    launcherBtn.setAttribute('aria-expanded', 'false');
    launcherBtn.setAttribute('aria-controls', 'chatbotPanel');
    launcherBtn.setAttribute('aria-label', 'DoğaBilge Asistanı aç');

    const launcherDot = document.createElement('span');
    launcherDot.className = 'chatbot-launcher-dot';
    launcherDot.setAttribute('aria-hidden', 'true');

    const launcherIcon = document.createElement('i');
    launcherIcon.className = 'bi bi-chat-dots-fill';
    launcherIcon.setAttribute('aria-hidden', 'true');

    const launcherLabel = document.createElement('span');
    launcherLabel.textContent = 'DoğaBilge Asistan';

    launcherBtn.appendChild(launcherDot);
    launcherBtn.appendChild(launcherIcon);
    launcherBtn.appendChild(launcherLabel);

    const panel = document.createElement('section');
    panel.id = 'chatbotPanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'DoğaBilge AI Sohbet Asistanı');
    panel.setAttribute('aria-modal', 'false');
    panel.hidden = true;

    // Header
    const header = document.createElement('div');
    header.className = 'chatbot-header';

    const brand = document.createElement('div');
    brand.className = 'chatbot-brand';

    const avatar = document.createElement('span');
    avatar.className = 'chatbot-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    const avatarIcon = document.createElement('i');
    avatarIcon.className = 'bi bi-stars';
    avatar.appendChild(avatarIcon);

    const titleWrap = document.createElement('div');
    titleWrap.className = 'chatbot-title-wrap';
    const title = document.createElement('h2');
    title.className = 'chatbot-title';
    title.textContent = 'DoğaBilge Asistan';
    const subtitle = document.createElement('p');
    subtitle.className = 'chatbot-subtitle';
    subtitle.textContent = 'Doğa, Eğitim & Yeşil YZ Rehberi';
    titleWrap.appendChild(title);
    titleWrap.appendChild(subtitle);

    brand.appendChild(avatar);
    brand.appendChild(titleWrap);

    const actions = document.createElement('div');
    actions.className = 'chatbot-header-actions';

    const clearBtn = document.createElement('button');
    clearBtn.id = 'chatbotClearBtn';
    clearBtn.type = 'button';
    clearBtn.className = 'chatbot-icon-btn';
    clearBtn.setAttribute('aria-label', 'Sohbeti temizle');
    clearBtn.setAttribute('title', 'Sohbeti temizle');
    const clearIcon = document.createElement('i');
    clearIcon.className = 'bi bi-trash3';
    clearIcon.setAttribute('aria-hidden', 'true');
    clearBtn.appendChild(clearIcon);

    const closeBtn = document.createElement('button');
    closeBtn.id = 'chatbotCloseBtn';
    closeBtn.type = 'button';
    closeBtn.className = 'chatbot-icon-btn';
    closeBtn.setAttribute('aria-label', 'Asistanı kapat');
    closeBtn.setAttribute('title', 'Kapat');
    const closeIcon = document.createElement('i');
    closeIcon.className = 'bi bi-x-lg';
    closeIcon.setAttribute('aria-hidden', 'true');
    closeBtn.appendChild(closeIcon);

    actions.appendChild(clearBtn);
    actions.appendChild(closeBtn);
    header.appendChild(brand);
    header.appendChild(actions);

    // Quick question chips
    const quickBar = document.createElement('div');
    quickBar.className = 'chatbot-quick-bar';
    quickBar.setAttribute('aria-label', 'Hızlı sorular');

    QUICK_QUESTIONS.forEach((questionText) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chatbot-chip';
      chip.setAttribute('data-chatbot-quick', questionText);
      chip.textContent = questionText;
      quickBar.appendChild(chip);
    });

    // Messages feed
    const messagesEl = document.createElement('div');
    messagesEl.id = 'chatbotMessages';
    messagesEl.setAttribute('role', 'log');
    messagesEl.setAttribute('aria-live', 'polite');

    // Input form
    const form = document.createElement('form');
    form.id = 'chatbotForm';
    form.setAttribute('novalidate', '');

    const input = document.createElement('input');
    input.id = 'chatbotInput';
    input.type = 'text';
    input.placeholder = 'Doğa, eğitim veya YZ hakkında sorun...';
    input.setAttribute('aria-label', 'Sohbet mesajınız');
    input.setAttribute('maxlength', '500');
    input.setAttribute('autocomplete', 'off');

    const sendBtn = document.createElement('button');
    sendBtn.id = 'chatbotSendBtn';
    sendBtn.type = 'submit';
    sendBtn.setAttribute('aria-label', 'Mesajı gönder');
    const sendIcon = document.createElement('i');
    sendIcon.className = 'bi bi-send-fill';
    sendIcon.setAttribute('aria-hidden', 'true');
    sendBtn.appendChild(sendIcon);

    form.appendChild(input);
    form.appendChild(sendBtn);

    panel.appendChild(header);
    panel.appendChild(quickBar);
    panel.appendChild(messagesEl);
    panel.appendChild(form);

    return {
      launcherBtn,
      panel,
      messagesEl,
      form,
      input,
      sendBtn,
      closeBtn,
      clearBtn,
      quickBar
    };
  }

  function initChatbot() {
    if (!document.body) return;
    if (document.getElementById('chatbotToggleBtn') || document.getElementById('chatbotPanel')) {
      return;
    }

    const ui = buildWidgetDom();
    document.body.appendChild(ui.launcherBtn);
    document.body.appendChild(ui.panel);

    function appendMessage(type, text) {
      const wrapper = document.createElement('div');
      wrapper.className = `chatbot-msg chatbot-msg--${type}`;

      const bubble = document.createElement('div');
      bubble.className = 'chatbot-bubble';

      if (type === 'refusal') {
        const badge = document.createElement('div');
        badge.className = 'chatbot-refusal-badge';
        const shieldIcon = document.createElement('i');
        shieldIcon.className = 'bi bi-shield-exclamation';
        shieldIcon.setAttribute('aria-hidden', 'true');
        const badgeText = document.createElement('span');
        badgeText.textContent = 'Güvenlik Kuralı • Yanıtlanmadı';
        badge.appendChild(shieldIcon);
        badge.appendChild(badgeText);
        bubble.appendChild(badge);
      }

      const bodyParagraph = document.createElement('div');
      bodyParagraph.textContent = text;
      bubble.appendChild(bodyParagraph);

      const meta = document.createElement('div');
      meta.className = 'chatbot-meta';
      const senderLabel =
        type === 'user' ? 'Siz' : type === 'refusal' ? 'Güvenlik Filtresi' : 'DoğaBilge Asistan';
      const timeStr = formatCurrentTime();
      meta.textContent = timeStr ? `${senderLabel} • ${timeStr}` : senderLabel;

      wrapper.appendChild(bubble);
      wrapper.appendChild(meta);
      ui.messagesEl.appendChild(wrapper);
      ui.messagesEl.scrollTop = ui.messagesEl.scrollHeight;
    }

    function resetConversation() {
      ui.messagesEl.innerHTML = '';
      appendMessage('bot', WELCOME_MESSAGE);
    }

    function setPanelOpen(isOpen) {
      ui.panel.hidden = !isOpen;
      ui.launcherBtn.setAttribute('aria-expanded', String(isOpen));
      ui.launcherBtn.setAttribute(
        'aria-label',
        isOpen ? 'DoğaBilge Asistanı kapat' : 'DoğaBilge Asistanı aç'
      );

      if (isOpen && typeof ui.input.focus === 'function') {
        window.requestAnimationFrame(() => ui.input.focus());
      }
    }

    function submitQuestion(rawQuestion) {
      const trimmed = typeof rawQuestion === 'string' ? rawQuestion.trim() : '';
      if (!trimmed) return;

      appendMessage('user', trimmed);
      const reply = getReplyForUserMessage(trimmed);
      appendMessage(reply.type, reply.text);
    }

    ui.launcherBtn.addEventListener('click', () => {
      setPanelOpen(ui.panel.hidden);
    });

    ui.closeBtn.addEventListener('click', () => {
      setPanelOpen(false);
      if (typeof ui.launcherBtn.focus === 'function') {
        ui.launcherBtn.focus();
      }
    });

    ui.clearBtn.addEventListener('click', () => {
      resetConversation();
      if (typeof ui.input.focus === 'function') {
        ui.input.focus();
      }
    });

    ui.quickBar.addEventListener('click', (event) => {
      const chip =
        event.target instanceof Element ? event.target.closest('[data-chatbot-quick]') : null;
      if (!chip) return;
      const question = chip.getAttribute('data-chatbot-quick') || '';
      submitQuestion(question);
    });

    ui.form.addEventListener('submit', (event) => {
      event.preventDefault();
      const text = ui.input.value;
      if (!text.trim()) {
        ui.input.focus();
        return;
      }
      ui.input.value = '';
      submitQuestion(text);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !ui.panel.hidden) {
        setPanelOpen(false);
        if (typeof ui.launcherBtn.focus === 'function') {
          ui.launcherBtn.focus();
        }
      }
    });

    resetConversation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
  } else {
    initChatbot();
  }
})();
