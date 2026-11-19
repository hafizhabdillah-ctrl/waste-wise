import { languages, useLanguage } from "../i18n.jsx";
import { Image, Pressable, Text, View } from "./primitives.jsx";

export const pages = ["home", "features", "about", "contact"];

export function PageLink({ page, children, className = "" }) {
  return (
    <Pressable
      accessibilityRole="link"
      className={className}
      onPress={() => {
        window.location.hash = `/${page}`;
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      {children}
    </Pressable>
  );
}

export function Brand({ light = false }) {
  return (
    <PageLink page="home" className={`brand${light ? " brand-light" : ""}`}>
      <Image
        className="brand-mark"
        source={{ uri: "/brand/wastewise-mark.svg" }}
        accessibilityLabel=""
        accessibilityElementsHidden
      />
      <Text className="brand-name">
        Waste<Text className="brand-name-accent">Wise</Text>
      </Text>
    </PageLink>
  );
}

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  return (
    <View
      className={`lang-toggle lang-toggle-${lang}`}
      role="radiogroup"
      aria-label={t.nav.languageLabel}
    >
      <View className="lang-thumb" aria-hidden="true" />
      {languages.map((code) => (
        <Pressable
          key={code}
          role="radio"
          aria-checked={lang === code}
          className={`lang-option${lang === code ? " lang-option-active" : ""}`}
          onPress={() => setLang(code)}
        >
          <Text>{code.toUpperCase()}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function Header({ page }) {
  const { t } = useLanguage();
  return (
    <View as="header" className="site-header">
      <View className="header-inner">
        <Brand />
        <View as="nav" className="main-nav" aria-label={t.nav.mainLabel}>
          {pages.map((item) => (
            <PageLink
              key={item}
              page={item}
              className={`nav-link${page === item ? " nav-link-active" : ""}`}
            >
              <Text>{t.nav[item]}</Text>
            </PageLink>
          ))}
        </View>
        <LanguageToggle />
      </View>
    </View>
  );
}
