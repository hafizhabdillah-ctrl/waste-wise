import { Brand, PageLink, pages } from "./navigation.jsx";
import { useLanguage } from "../i18n.jsx";
import { Text, View } from "./primitives.jsx";

export function ProductCallout() {
  const { t } = useLanguage();
  return (
    <View className="callout-section">
      <View className="callout-inner content-wrap">
        <View className="callout-copy">
          <Text className="section-kicker">{t.callout.kicker}</Text>
          <Text as="h2" className="callout-title">
            {t.callout.title}
            <Text className="serif-accent">{t.callout.accent}</Text>
          </Text>
        </View>
        <PageLink page="contact" className="button button-dark">
          <Text>{t.callout.button}</Text>
          <Text className="arrow" aria-hidden="true">↗</Text>
        </PageLink>
        <View className="callout-decoration" aria-hidden="true">W</View>
      </View>
    </View>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <View as="footer" className="site-footer">
      <View className="footer-inner content-wrap">
        <View className="footer-brand-block">
          <Brand light />
          <Text className="footer-tagline">
            {t.footer.tagline}
          </Text>
        </View>
        <View className="footer-links">
          <Text className="footer-label">{t.footer.explore}</Text>
          {pages.map((item) => (
            <PageLink key={item} page={item} className="footer-link">
              <Text>{t.nav[item]}</Text>
            </PageLink>
          ))}
        </View>
        <View className="footer-note">
          <Text className="footer-label">WASTEWISE / 2026</Text>
          <Text>{t.footer.note}</Text>
        </View>
      </View>
      <View className="footer-bottom content-wrap">
        <Text>© 2026 WasteWise</Text>
        <Text>{t.footer.madeFor}</Text>
      </View>
    </View>
  );
}

