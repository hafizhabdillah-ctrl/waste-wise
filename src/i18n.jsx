import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "wastewise-lang";
export const languages = ["id", "en"];

const en = {
  meta: {
    description:
      "WasteWise: the smart bin that uses computer vision to sort organic and non-organic waste.",
  },
  nav: {
    home: "Home",
    features: "Features",
    about: "About",
    contact: "Contact",
    mainLabel: "Main navigation",
    languageLabel: "Language",
  },
  common: {
    organic: "Organic",
    nonOrganic: "Non-organic",
    learnMore: "Learn more",
  },
  home: {
    heroTitle: "Sorts itself.",
    heroTag: "The smart sorting bin",
    heroCta: "Explore",
    heroImageAlt: "The WasteWise prototype, a stainless steel bin with a servo-driven lid and an ESP32 board",
    statementA: "It sees what you throw away.",
    statementB: "Then puts it where it belongs.",
    highlightsLabel: "Highlights",
    highlights: [
      // U+2011 non-breaking hyphen keeps "non‑organic" on one line.
      "Its camera tells organic from non‑organic.",
      "One lid. Two sides. Always the right one.",
      "Knows when it’s full. So you don’t have to check.",
      "Your bin’s status, right on your phone.",
    ],
    prev: "Previous",
    next: "Next",
    goTo: "Go to highlight",
    closerTitle: "Take a closer look.",
    viewsLabel: "Choose a view",
    views: { angle: "Angle", front: "Front", top: "Top" },
    viewAlts: {
      angle: "WasteWise bin seen from an angle",
      front: "WasteWise bin seen from the front",
      top: "Close-up of the WasteWise lid and its servo",
    },
    stepsTitle: "Three steps. No guessing.",
    steps: [
      { title: "Drop it in.", body: "Throw it away, just like always." },
      { title: "It takes a look.", body: "Computer vision works out what type of waste it is." },
      { title: "Sorted.", body: "The lid tips it into the right compartment." },
    ],
  },
  dashboard: {
    connected: "Connected",
    title: "Your bin at a glance",
    fullness: "Fullness",
    alert: "Organic is almost full",
    note: "Illustrative preview",
  },
  features: {
    name: "Features",
    title: "Five features. One smart bin.",
    lede: "Everything WasteWise does, in plain words.",
    imageAlt: "The WasteWise bin seen from an angle",
    list: [
      {
        title: "Auto sort",
        body: "Recognized waste goes straight into the organic or non‑organic compartment.",
      },
      {
        title: "Computer vision",
        body: "A camera looks at each item and works out where it belongs.",
      },
      {
        title: "Compartment fullness",
        body: "See how full each compartment is, any time.",
      },
      {
        title: "Blynk dashboard",
        body: "Status and fullness, all in one place.",
      },
      {
        title: "Notifications",
        body: "Get a heads-up when a compartment is nearly full.",
      },
    ],
    notification: {
      app: "WasteWise",
      time: "now",
      first: "Organic side is almost full.",
      second: "Non-organic compartment was emptied.",
    },
  },
  about: {
    name: "About",
    title: "Better sorting starts with better understanding.",
    lede: "We’re rethinking the everyday bin with one idea: when sorting is easy, it becomes a habit.",
    quote: "Small decisions. Smarter by design.",
    quoteCaption: "The WasteWise idea",
    imageAlt: "The WasteWise bin seen from the front",
    principlesTitle: "What guides us.",
    principles: [
      {
        title: "Clarity over complexity.",
        body: "Sorting should feel obvious. Computer vision does the hard part.",
      },
      {
        title: "Technology with purpose.",
        body: "Smart features only matter when they solve a real, everyday problem.",
      },
      {
        title: "One habit at a time.",
        body: "Make the right choice easy, and better routines follow.",
      },
    ],
  },
  contact: {
    name: "Contact",
    title: "Let’s talk.",
    lede: "Questions, ideas, or want to see WasteWise in your space? We’d love to hear from you.",
    emailLabel: "Email us",
    imageAlt: "Close-up of the servo that tilts the WasteWise lid",
  },
  callout: {
    title: "Ready to see waste in a new light?",
    button: "Get in touch",
  },
  footer: {
    tagline: "A smarter way to sort.",
    madeFor: "Made for a more mindful future.",
  },
};

const id = {
  meta: {
    description:
      "WasteWise: tempat sampah pintar yang memakai computer vision untuk memilah sampah organik dan anorganik.",
  },
  nav: {
    home: "Beranda",
    features: "Fitur",
    about: "Tentang",
    contact: "Kontak",
    mainLabel: "Navigasi utama",
    languageLabel: "Bahasa",
  },
  common: {
    organic: "Organik",
    nonOrganic: "Anorganik",
    learnMore: "Selengkapnya",
  },
  home: {
    heroTitle: "Pilah sendiri.",
    heroTag: "Tempat sampah pemilah pintar",
    heroCta: "Jelajahi",
    heroImageAlt: "Prototipe WasteWise, tempat sampah baja tahan karat dengan tutup bergerak servo dan papan ESP32",
    statementA: "Ia melihat sampah Anda.",
    statementB: "Lalu menaruhnya di tempatnya.",
    highlightsLabel: "Sorotan",
    highlights: [
      "Kamera pembeda organik dan anorganik.",
      "Satu tutup. Dua sisi. Selalu yang tepat.",
      "Tahu kapan penuh. Anda tak perlu mengecek.",
      "Statusnya, langsung di ponsel Anda.",
    ],
    prev: "Sebelumnya",
    next: "Berikutnya",
    goTo: "Buka sorotan",
    closerTitle: "Lihat lebih dekat.",
    viewsLabel: "Pilih tampilan",
    views: { angle: "Samping", front: "Depan", top: "Atas" },
    viewAlts: {
      angle: "Tempat sampah WasteWise dilihat dari samping",
      front: "Tempat sampah WasteWise dilihat dari depan",
      top: "Tampilan dekat tutup WasteWise dan servonya",
    },
    stepsTitle: "Tiga langkah. Tanpa ragu.",
    steps: [
      { title: "Masukkan.", body: "Buang sampah Anda, seperti biasa." },
      { title: "Ia melihat.", body: "Computer vision mengenali jenis sampahnya." },
      { title: "Terpilah.", body: "Tutup memiringkannya ke bilik yang tepat." },
    ],
  },
  dashboard: {
    connected: "Terhubung",
    title: "Status sekilas",
    fullness: "Kepenuhan",
    alert: "Organik hampir penuh",
    note: "Ilustrasi pratinjau",
  },
  features: {
    name: "Fitur",
    title: "Lima fitur. Satu alat pintar.",
    lede: "Kemampuan WasteWise, secara sederhana.",
    imageAlt: "Tempat sampah WasteWise dilihat dari samping",
    list: [
      {
        title: "Pilah otomatis",
        body: "Sampah yang dikenali langsung masuk ke bilik organik atau anorganik.",
      },
      {
        title: "Computer vision",
        body: "Kamera melihat setiap benda dan menentukan tempatnya.",
      },
      {
        title: "Kepenuhan bilik",
        body: "Cek seberapa penuh setiap bilik, kapan saja.",
      },
      {
        title: "Dasbor Blynk",
        body: "Status dan kepenuhan, di satu layar.",
      },
      {
        title: "Notifikasi",
        body: "Dapatkan pemberitahuan saat bilik hampir penuh.",
      },
    ],
    notification: {
      app: "WasteWise",
      time: "baru saja",
      first: "Bilik organik hampir penuh.",
      second: "Bilik anorganik sudah dikosongkan.",
    },
  },
  about: {
    name: "Tentang",
    title: "Memilah yang baik dimulai dari pemahaman.",
    lede: "Kami memikirkan ulang tempat sampah sehari-hari dengan satu ide: saat memilah itu mudah, ia menjadi kebiasaan.",
    quote: "Keputusan kecil. Dirancang cerdas.",
    quoteCaption: "Ide di balik WasteWise",
    imageAlt: "Tempat sampah WasteWise dilihat dari depan",
    principlesTitle: "Yang memandu kami.",
    principles: [
      {
        title: "Jelas, bukan rumit.",
        body: "Memilah harus terasa jelas. Kamera yang kerjakan bagian sulit.",
      },
      {
        title: "Teknologi yang bertujuan.",
        body: "Fitur pintar baru berarti jika memecahkan masalah sehari-hari.",
      },
      {
        title: "Satu kebiasaan demi satu.",
        body: "Buat pilihan tepat jadi mudah, kebiasaan baik pun mengikuti.",
      },
    ],
  },
  contact: {
    name: "Kontak",
    title: "Mari bicara.",
    lede: "Ada pertanyaan, ide, atau ingin WasteWise di tempat Anda? Kami senang mendengarnya.",
    emailLabel: "Kirim email",
    imageAlt: "Tampilan dekat servo penggerak tutup WasteWise",
  },
  callout: {
    title: "Siap melihat sampah dari sisi baru?",
    button: "Hubungi kami",
  },
  footer: {
    tagline: "Cara memilah yang lebih cerdas.",
    madeFor: "Dibuat untuk masa depan yang lebih sadar.",
  },
};

export const dictionaries = { en, id };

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

/**
 * Renders visible text in every language at once, stacked in one grid cell, and
 * hides all but the active one. The box is always sized to the longest
 * translation, so switching language never moves, wraps or resizes anything.
 *
 *   <T>{(d) => d.home.heroTitle}</T>
 *
 * Use plain `t` (from useLanguage) only for attributes such as alt/aria-label,
 * which don't affect layout.
 */
export function T({ children: render }) {
  const { lang } = useLanguage();
  return (
    <span className="inline-grid">
      {languages.map((code) => (
        <span
          key={code}
          lang={code}
          aria-hidden={code === lang ? undefined : true}
          className={`[grid-area:1/1] ${code === lang ? "" : "invisible"}`}
        >
          {render(dictionaries[code])}
        </span>
      ))}
    </span>
  );
}
