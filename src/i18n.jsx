import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "wastewise-lang";
export const languages = ["id", "en"];

const en = {
  meta: {
    description:
      "Meet WasteWise: a smarter automatic bin that uses computer vision to sort organic and non-organic waste.",
  },
  nav: {
    home: "Home",
    features: "Features",
    about: "About",
    contact: "Contact",
    mainLabel: "Main navigation",
    languageLabel: "Language",
  },
  bin: {
    illustrationLabel: "Illustration of the WasteWise sorting bin",
    organic: "Organic",
    organicCaption: "Back to the earth",
    nonOrganic: "Non-organic",
    nonOrganicCaption: "Sorted for tomorrow",
    status: "READY TO SORT",
    caption: "Seeing waste differently",
  },
  home: {
    eyebrow: "Smarter sorting starts here",
    heroA: "A little ",
    heroAccentA: "smarter.",
    heroB: "A lot ",
    heroAccentB: "greener.",
    heroDescription:
      "Meet the automatic bin that uses computer vision to tell organic waste from non-organic — helping every throw land in the right place.",
    exploreFeatures: "Explore the features",
    letsTalk: "Let’s talk",
    heroNote: "Thoughtful technology for everyday habits.",
    introKicker: "Waste, meet wise",
    introTitle: "Sorting shouldn’t ",
    introAccent: "be a guessing game.",
    introCopy:
      "WasteWise brings a more considered approach to waste sorting. Computer vision helps identify what you’re throwing away, so organic and non-organic waste can go where they belong.",
    featureKicker: "The thoughtful bin",
    featureTitle: "Designed to make ",
    featureAccent: "good habits easier.",
    seeAllFeatures: "See all features",
    features: [
      {
        title: "Automatic sorting",
        description: "Organic and non-organic waste are directed into their respective compartments.",
      },
      {
        title: "Computer vision",
        description: "The bin uses visual recognition to help identify the type of waste.",
      },
      {
        title: "Compartment fullness",
        description: "Keep an eye on how full the waste compartments are getting.",
      },
    ],
    processKicker: "How it works",
    processTitle: "Three steps.",
    processAccent: "Less second-guessing.",
    steps: [
      { title: "Drop it in", description: "Dispose of your waste as usual." },
      { title: "Let vision take a look", description: "Computer vision helps identify the type of waste." },
      { title: "Sorted thoughtfully", description: "The bin directs it to the organic or non-organic compartment." },
    ],
  },
  features: {
    kicker: "Made for a smarter sort",
    title: "Meet the features behind ",
    lede: "From computer vision to a connected dashboard, each feature helps make waste sorting simpler to understand and easier to manage.",
    talkToUs: "Talk to us",
    asideCopy: "Thoughtful tools for the everyday journey from waste to wiser habits.",
    overviewKicker: "What it can do",
    overviewTitle: "Five features. ",
    overviewAccent: "One smarter bin.",
    overviewNote: "See how sorting, status, and updates work together in one considered experience.",
    list: [
      {
        title: "Auto sort",
        description:
          "WasteWise automatically routes recognized waste into the organic or non-organic compartment, making sorting part of the everyday routine.",
      },
      {
        title: "Computer Vision",
        description:
          "A camera-based vision system examines an item and helps identify which waste stream it belongs in.",
      },
      {
        title: "Compartment fullness",
        description:
          "Check the fullness of each compartment so you can tell when organic or non-organic waste is ready to be emptied.",
      },
      {
        title: "Blynk Dashboard",
        description:
          "A connected dashboard gives you a quick view of the bin’s available status and compartment fullness information.",
      },
      {
        title: "Notifications",
        description:
          "Receive a timely heads-up when the bin needs attention, such as when a compartment is getting full.",
      },
    ],
    dashboardKicker: "Connected, at a glance",
    dashboardTitle: "Your bin’s status, ",
    dashboardAccent: "in one place.",
    dashboardDescription:
      "The Blynk Dashboard is designed to give you a clear view of compartment fullness. Notifications can help you know when it’s time to check on your bin.",
    benefits: [
      "View organic and non-organic compartment status",
      "Get notified when the bin may need attention",
    ],
    preview: {
      label: "Illustrative WasteWise Blynk Dashboard preview",
      connected: "CONNECTED",
      eyebrow: "BLYNK / DEVICE OVERVIEW",
      title: "Your bin at a glance",
      live: "LIVE VIEW",
      organic: "ORGANIC",
      nonOrganic: "NON-ORGANIC",
      status: "Bin status",
      fullness: "Compartment fullness",
      alertTitle: "Notifications keep you in the loop",
      alertCaption: "Illustrative dashboard preview",
    },
  },
  about: {
    kicker: "A more thoughtful everyday",
    title: "We believe better sorting starts with ",
    accent: "better understanding.",
    lede: "WasteWise is rethinking the everyday bin with a simple idea: when sorting is easier, it can become a more natural part of daily life.",
    quote: "“Small decisions,\nsmarter by design.”",
    caption: "THE WASTEWISE IDEA",
    principlesKicker: "What guides us",
    principles: [
      {
        title: "Clarity over complexity",
        body: "Sorting should feel intuitive. We use computer vision to help distinguish organic from non-organic waste.",
      },
      {
        title: "Technology with purpose",
        body: "Smart features matter most when they solve a real, everyday challenge in a practical way.",
      },
      {
        title: "Better, one habit at a time",
        body: "Making the right choice easier can help people build more thoughtful routines around waste.",
      },
    ],
  },
  contact: {
    kicker: "Let’s make a difference",
    title: "Good ideas start with ",
    accent: "a conversation.",
    lede: "Curious about WasteWise? We’d love to hear what you think, answer your questions, or explore how smarter sorting could fit your space.",
    sayHello: "Say hello",
    hint: "Replace this placeholder with your preferred contact email.",
    asideTitle: "Better sorting is a conversation worth having.",
    asideFoot: "Thoughtful technology. Everyday impact.",
    bottomA: "Have a question or an idea?",
    bottomB: "We’re listening.",
  },
  callout: {
    kicker: "A better kind of bin",
    title: "Ready to see waste ",
    accent: "in a new light?",
    button: "Connect with us",
  },
  footer: {
    tagline: "A smarter way to sort.\nA more thoughtful way forward.",
    explore: "Explore",
    note: "Thoughtfully sorting toward a greener everyday.",
    madeFor: "Made for a more mindful future.",
  },
};

const id = {
  meta: {
    description:
      "Kenali WasteWise: tempat sampah otomatis yang lebih cerdas, memakai computer vision untuk memilah sampah organik dan anorganik.",
  },
  nav: {
    home: "Beranda",
    features: "Fitur",
    about: "Tentang",
    contact: "Kontak",
    mainLabel: "Navigasi utama",
    languageLabel: "Bahasa",
  },
  bin: {
    illustrationLabel: "Ilustrasi tempat sampah pemilah WasteWise",
    organic: "Organik",
    organicCaption: "Kembali ke bumi",
    nonOrganic: "Anorganik",
    nonOrganicCaption: "Dipilah untuk esok",
    status: "SIAP MEMILAH",
    caption: "Melihat sampah dengan cara baru",
  },
  home: {
    eyebrow: "Memilah lebih cerdas dimulai di sini",
    heroA: "Sedikit lebih ",
    heroAccentA: "cerdas.",
    heroB: "Jauh lebih ",
    heroAccentB: "hijau.",
    heroDescription:
      "Kenali tempat sampah otomatis yang memakai computer vision untuk membedakan sampah organik dan anorganik — agar setiap buangan masuk ke tempat yang tepat.",
    exploreFeatures: "Jelajahi fiturnya",
    letsTalk: "Mari bicara",
    heroNote: "Teknologi yang bijak untuk kebiasaan sehari-hari.",
    introKicker: "Sampah, kenalkan bijak",
    introTitle: "Memilah sampah tak seharusnya ",
    introAccent: "jadi tebak-tebakan.",
    introCopy:
      "WasteWise menghadirkan cara memilah sampah yang lebih matang. Computer vision membantu mengenali apa yang Anda buang, sehingga sampah organik dan anorganik masuk ke tempatnya masing-masing.",
    featureKicker: "Tempat sampah yang bijak",
    featureTitle: "Dirancang agar ",
    featureAccent: "kebiasaan baik lebih mudah.",
    seeAllFeatures: "Lihat semua fitur",
    features: [
      {
        title: "Pemilahan otomatis",
        description: "Sampah organik dan anorganik diarahkan ke bilik masing-masing.",
      },
      {
        title: "Computer vision",
        description: "Tempat sampah memakai pengenalan visual untuk membantu mengenali jenis sampah.",
      },
      {
        title: "Keterpenuhan bilik",
        description: "Pantau seberapa penuh bilik-bilik sampah.",
      },
    ],
    processKicker: "Cara kerjanya",
    processTitle: "Tiga langkah.",
    processAccent: "Tanpa ragu lagi.",
    steps: [
      { title: "Masukkan sampah", description: "Buang sampah Anda seperti biasa." },
      { title: "Biarkan kamera melihat", description: "Computer vision membantu mengenali jenis sampah." },
      { title: "Terpilah dengan cermat", description: "Tempat sampah mengarahkannya ke bilik organik atau anorganik." },
    ],
  },
  features: {
    kicker: "Dibuat untuk memilah lebih cerdas",
    title: "Kenali fitur-fitur di balik ",
    lede: "Dari computer vision hingga dasbor yang terhubung, setiap fitur membuat pemilahan sampah lebih mudah dipahami dan dikelola.",
    talkToUs: "Hubungi kami",
    asideCopy: "Alat yang bijak untuk perjalanan sehari-hari dari sampah menuju kebiasaan yang lebih baik.",
    overviewKicker: "Apa yang bisa dilakukan",
    overviewTitle: "Lima fitur. ",
    overviewAccent: "Satu tempat sampah cerdas.",
    overviewNote: "Lihat bagaimana pemilahan, status, dan pembaruan bekerja bersama dalam satu pengalaman yang utuh.",
    list: [
      {
        title: "Pemilahan otomatis",
        description:
          "WasteWise otomatis mengarahkan sampah yang dikenali ke bilik organik atau anorganik, sehingga memilah jadi bagian dari rutinitas.",
      },
      {
        title: "Computer Vision",
        description:
          "Sistem penglihatan berbasis kamera memeriksa benda dan membantu menentukan jenis sampahnya.",
      },
      {
        title: "Keterpenuhan bilik",
        description:
          "Cek tingkat kepenuhan setiap bilik, sehingga Anda tahu kapan sampah organik atau anorganik siap dikosongkan.",
      },
      {
        title: "Dasbor Blynk",
        description:
          "Dasbor yang terhubung memberi gambaran cepat tentang status tempat sampah dan tingkat kepenuhan bilik.",
      },
      {
        title: "Notifikasi",
        description:
          "Dapatkan pemberitahuan tepat waktu saat tempat sampah perlu diperhatikan, misalnya ketika bilik hampir penuh.",
      },
    ],
    dashboardKicker: "Terhubung, sekilas pandang",
    dashboardTitle: "Status tempat sampah, ",
    dashboardAccent: "dalam satu layar.",
    dashboardDescription:
      "Dasbor Blynk dirancang untuk menampilkan tingkat kepenuhan bilik dengan jelas. Notifikasi membantu Anda tahu kapan harus memeriksa tempat sampah.",
    benefits: [
      "Lihat status bilik organik dan anorganik",
      "Dapatkan notifikasi saat tempat sampah perlu diperhatikan",
    ],
    preview: {
      label: "Ilustrasi pratinjau Dasbor Blynk WasteWise",
      connected: "TERHUBUNG",
      eyebrow: "BLYNK / RINGKASAN PERANGKAT",
      title: "Tempat sampah Anda sekilas",
      live: "LANGSUNG",
      organic: "ORGANIK",
      nonOrganic: "ANORGANIK",
      status: "Status bilik",
      fullness: "Kepenuhan bilik",
      alertTitle: "Notifikasi membuat Anda tetap tahu",
      alertCaption: "Ilustrasi pratinjau dasbor",
    },
  },
  about: {
    kicker: "Keseharian yang lebih bijak",
    title: "Kami percaya pemilahan yang baik berawal dari ",
    accent: "pemahaman yang baik.",
    lede: "WasteWise memikirkan ulang tempat sampah sehari-hari dengan satu ide sederhana: ketika memilah lebih mudah, ia bisa menjadi bagian alami dari keseharian.",
    quote: "“Keputusan kecil,\ncerdas sejak dirancang.”",
    caption: "IDE DI BALIK WASTEWISE",
    principlesKicker: "Yang memandu kami",
    principles: [
      {
        title: "Jelas, bukan rumit",
        body: "Memilah harus terasa intuitif. Kami memakai computer vision untuk membantu membedakan sampah organik dan anorganik.",
      },
      {
        title: "Teknologi yang bertujuan",
        body: "Fitur pintar paling berarti saat menyelesaikan tantangan nyata sehari-hari dengan cara yang praktis.",
      },
      {
        title: "Lebih baik, satu kebiasaan demi satu",
        body: "Membuat pilihan yang tepat jadi lebih mudah membantu orang membangun rutinitas yang lebih bijak terhadap sampah.",
      },
    ],
  },
  contact: {
    kicker: "Mari membuat perbedaan",
    title: "Ide bagus berawal dari ",
    accent: "sebuah percakapan.",
    lede: "Penasaran dengan WasteWise? Kami ingin mendengar pendapat Anda, menjawab pertanyaan, atau membahas bagaimana pemilahan cerdas bisa cocok untuk tempat Anda.",
    sayHello: "Sapa kami",
    hint: "Ganti placeholder ini dengan email kontak pilihan Anda.",
    asideTitle: "Pemilahan yang lebih baik layak dibicarakan.",
    asideFoot: "Teknologi yang bijak. Dampak sehari-hari.",
    bottomA: "Punya pertanyaan atau ide?",
    bottomB: "Kami mendengarkan.",
  },
  callout: {
    kicker: "Tempat sampah yang lebih baik",
    title: "Siap melihat sampah ",
    accent: "dari sudut pandang baru?",
    button: "Terhubung dengan kami",
  },
  footer: {
    tagline: "Cara memilah yang lebih cerdas.\nLangkah ke depan yang lebih bijak.",
    explore: "Jelajahi",
    note: "Memilah dengan cermat menuju keseharian yang lebih hijau.",
    madeFor: "Dibuat untuk masa depan yang lebih sadar.",
  },
};

const dictionaries = { en, id };

function initialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (languages.includes(saved)) return saved;
  } catch {
    // Storage can be unavailable (private mode); fall through to browser language.
  }
  return navigator.language?.toLowerCase().startsWith("id") ? "id" : "en";
}

const LanguageContext = createContext({ lang: "en", setLang: () => {}, t: en });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", dictionaries[lang].meta.description);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures; the choice still applies for this visit.
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
