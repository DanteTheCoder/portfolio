import type { Dict } from "./en";

const tr: Dict = {
  meta: {
    title: "Talha Kekik, Software Engineer",
    description:
      "Talha Kekik, Köln'de yaşayan full-stack yazılım mühendisi. React, Next.js ve Node ile web ürünleri ve Android kelime oyunu Word Getaway'i geliştiriyor.",
  },
  nav: {
    items: {
      "latest-project": "Yeni uygulama",
      about: "Hakkımda",
      experience: "Deneyim",
      projects: "Projeler",
      skills: "Yetenekler",
      contact: "İletişim",
    },
    backToTop: "Başa dön",
    downloadCv: "CV indir",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    sections: "Bölümler",
    language: "Dil",
  },
  hero: {
    badge: "Almanya'da ve remote yazılım mühendisliği pozisyonlarına açığım",
    h1: "Talha Kekik, yazılım mühendisi",
    lead: "Köln'de full-stack yazılım mühendisiyim. Geliştirdiklerim:",
    roles: ["full-stack web uygulamaları", "React & Next.js ürünleri", "headless CMS platformları", "veri dashboard'ları", "bir Android kelime oyunu"],
    seeWork: "İşlerime göz at",
    getInTouch: "İletişime geç",
    justReleased: "Yeni çıktı",
    onPlay: "Google Play'deki kelime oyunumuz",
  },
  latest: {
    eyebrow: "Son proje, yayında",
    sub: "Android kelime bulmacası, Kelimeyolu olarak geliştirildi",
    title: "Word Getaway, ilk Android oyunumuz",
    body:
      "Harfleri kaydırarak kelimeleri bul, bulmacayı doldur ve dünyanın en güzel şehirlerini bulmaca bulmaca gez. Oyunu sakin olsun diye tasarladık: İstanbul'dan Roma'ya, Kahire'den Kyoto'ya, köşede işleyen bir sayaç olmadan.",
    stats: { puzzles: "bulmaca", cities: "şehir", countries: "ülke" },
    getItOn: "Hemen indir",
    iconAlt: "Word Getaway uygulama ikonu",
    shotAlt: (i) => `Word Getaway ekran görüntüsü ${i}`,
    shotNext: (i, n) => `Ekran görüntüsü ${i} / ${n}. Sonrakini göster`,
    shotShow: (i) => `Ekran görüntüsü ${i}'i göster`,
    tryTitle: "Oyunun temel hamlesini burada dene",
    tryBody:
      "Oyunun tamamı tek bir hareket: çarktaki harflerin üzerinden sürükleyerek kelime oluştur. Bu mini sürüm yalnızca REACT harflerinden oluşan İngilizce kelimeleri biliyor.",
    features: [
      { title: "Süre yok", body: "Ceza yok, baskı yok. Kendi hızında oyna." },
      { title: "Günlük bulmaca", body: "Her gün yeni bir bulmaca, şans çarkı ve bonus kelimeler." },
      { title: "İpucu & karıştır", body: "Takıldın mı? Bir harf aç ya da çarkı karıştır." },
      { title: "Suluboya şehirler", body: "Her şehir el çizimi tarzında görsellerle açılıyor." },
    ],
  },
  wheel: {
    done: "Harika. Oyunun özü bu, üstüne 450 bulmaca daha var.",
    dup: "Bunu zaten buldun.",
    miss: "Burada böyle bir kelime yok. Başka bir yol dene.",
    toGo: (n) => `${n} kaldı.`,
    start: (n) => `Harflerin üzerinden sürükleyip ${n} kelime bul.`,
    aria: (letters, msg) => `Harf çarkı, harfler: ${letters}. ${msg}`,
  },
  about: {
    title: "Biraz benden",
    cardTitle: "Software Engineer",
    p1:
      "4 yılı aşkın deneyime sahip full-stack yazılım mühendisiyim. Web ürünlerini uçtan uca tasarlayıp geliştiriyorum: önde React ve Next.js, arkada Node, Express ve PostgreSQL, bir de hepsini yayına alan CI/CD. Bu da e-ticaret ve ödeme sistemleri, headless CMS platformları ve her gün kullanılan dashboard'lar demek.",
    p2:
      "İlk satır kodu yazmadan önce mimariyi düşünürüm. Temiz arayüz ve hızlı sayfalar benim için önemli. İyi yazılım hem teknik olarak sağlam hem de kullanması keyifli olmalı. Son dönemde bu, Android için sakin bir kelime oyunu tasarlamak oldu.",
    facts: [
      { k: "Konum", v: "Köln, Almanya" },
      { k: "Deneyim", v: "4+ yıl, full-stack web" },
      { k: "Eğitim", v: "Bilgisayar Mühendisliği lisans, ODTÜ Ankara (2017–2021, GPA 3.29)" },
      { k: "Diller", v: "Türkçe (anadil), İngilizce (profesyonel), Almanca (öğreniyorum)" },
    ],
  },
  experience: {
    title: "Çalıştığım yerler",
    sub: "Dört yıldır gerçek sonuçlar getiren ürünler geliştiriyorum.",
    current: "Mevcut pozisyon",
    items: [
      {
        role: "Front End Developer, React & Next.js",
        location: "Köln, Almanya",
        period: "Mart 2024 – günümüz",
        wins: ["bağış", "bağışçı", "reklam performansı"],
        highlights: [
          "Kurumun web sitesini eski PHP altyapısından tamamen entegre headless CMS'li Next.js'e taşıdım (bağışlar, SEO, çok dilli içerik)",
          "İki faktörlü doğrulamalı, çok dil ve çok para birimi destekli güvenli bir kullanıcı sistemi kurdum",
          "PayPal ve Stripe ödeme entegrasyonlu e-ticaret geliştirdim",
          "Google ve Meta pazarlama araçlarını entegre ederek reklam performansını %24 artırdım",
          "Çalışanlar için dahili bir Next.js uygulaması geliştirdim: SMS ve WhatsApp ile bağışçı iletişimi ve veri takibi",
          "Medya işleme ve dahili iş akışları için Python otomasyonları yazarak verimliliği ~%25 artırdım",
          "Manuel deployment işinin çoğunu ortadan kaldıran bir GitLab CI/CD pipeline'ı kurdum",
          "Bağışçı yönetimi için veri görselleştirme ve CRM arayüzlerinde birlikte çalıştım",
        ],
      },
      {
        role: "Front End Developer & Data Analyst",
        location: "İstanbul, Türkiye",
        period: "Haziran 2022 – Mart 2024",
        wins: [],
        highlights: [
          "React ve Next.js ile web uygulamaları geliştirdim ve bakımını yaptım, RESTful API entegrasyonları kurdum",
          "İş kararlarını desteklemek için PostgreSQL ve Metabase ile veri analizi ve görselleştirme yaptım",
          "Dahili raporlama ve performans takibi için interaktif dashboard'lar geliştirdim",
          "Mevcut web uygulamalarının arayüzünü ve performansını iyileştirdim",
          "Tutarlı bir kullanıcı deneyimi için tasarım ve backend ekipleriyle birlikte çalıştım",
        ],
      },
    ],
  },
  projects: {
    title: "Geliştirdiklerim",
    sub: "Ürünler, platformlar ve deneyler, çoğu ölçülebilir sonuçlarla.",
    visit: "Ziyaret et ↗",
    internal: "Dahili",
    more: "GitHub'da daha fazlası",
    items: [
      {
        title: "MeinJobs, iş ilanı sitesi & başvuru takibi",
        description:
          "Binlerce şirketin kariyer sayfasını tarayarak 25.000'den fazla güncel ilan topluyor. Doğrudan şirket sitesinden başvur, her başvuruyu dahili Kanban panosunda takip et.",
        metrics: ["25k+ ilan", "Full-stack", "Yayında"],
      },
      {
        title: "ILA Europe kâr amacı gütmeyen platform",
        description:
          "Tüm siteyi eski PHP'den headless CMS'li Next.js'e taşıdım; çok dil ve çok para birimi desteği, 2FA, PayPal ve Stripe ödeme ile.",
        metrics: ["+%33 bağış", "+%19 bağışçı", "+%24 reklam"],
      },
      {
        title: "Skies hava durumu",
        description:
          "Scroll'a bağlı geçişleri denemek için React 18 ve Vite ile yaptığım yan proje. Tahminler için Open-Meteo API kullanıyor. Vercel'de yayında.",
        metrics: ["Scroll geçişleri"],
      },
      {
        title: "Dahili operasyon paneli",
        description:
          "Çalışanlar için SMS ve WhatsApp ile bağışçı iletişimi, veri takibi ve CRM görünümleri sunan dahili bir Next.js uygulaması.",
        metrics: ["+%25 verimlilik", "SMS & WhatsApp"],
      },
      {
        title: "Veri görselleştirme paketi",
        description:
          "PostgreSQL ve Metabase analizlerine dayanan, dahili raporlama ve performans takibi için interaktif dashboard'lar.",
        metrics: ["KPI dashboard'ları", "Otomatik raporlar"],
      },
      {
        title: "Medya işleme otomasyonu",
        description:
          "Mevcut GitLab pipeline'larına bağlanan, medya işleme ve dahili iş akışları için Python araçları. Verimliliği yaklaşık %25 artırdı.",
        metrics: ["+%25 verimlilik"],
      },
    ],
  },
  skills: {
    title: "Araç kutum",
    sub: "Her gün kullandıklarım ve ne kadar iyi bildiğim.",
    groups: ["Framework & kütüphaneler", "Diller", "Backend & araçlar"],
    stackLabel: "Teknoloji yığını",
  },
  marquee: { label: "Kullandığım araçlar" },
  contact: {
    title: "Aklında bir pozisyon ya da proje mi var?",
    body:
      "Almanya'da ve remote yazılım mühendisliği ve full-stack pozisyonlarına açığım. Ne üzerinde çalıştığını yaz, konuşalım.",
    email: "E-posta gönder",
    copied: "Panoya kopyalandı",
    location: "Köln, Almanya",
    backToTop: "Başa dön ↑",
  },
};

export default tr;
