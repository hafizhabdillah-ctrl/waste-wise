import { Text, View } from "../components/primitives.jsx";
import { useLanguage } from "../i18n.jsx";

export default function ContactPage() {
  const c = useLanguage().t.contact;
  return (
    <View as="main" className="inner-page contact-page">
      <View className="contact-hero content-wrap">
        <View className="contact-copy">
          <Text className="section-kicker">{c.kicker}</Text>
          <Text as="h1" className="page-title">
            {c.title}
            <Text className="serif-accent dark-accent">{c.accent}</Text>
          </Text>
          <Text className="page-lede">
            {c.lede}
          </Text>
          <View className="contact-email-card">
            <View className="contact-icon">✳</View>
            <View className="contact-email-copy">
              <Text className="contact-label">{c.sayHello}</Text>
              <Text className="contact-email">hello@wastewise.example</Text>
              <Text className="contact-hint">
                {c.hint}
              </Text>
            </View>
          </View>
        </View>
        <View className="contact-aside">
          <View className="contact-aside-top">
            <Text className="contact-aside-kicker">WASTEWISE / 01</Text>
            <Text className="contact-aside-symbol">↗</Text>
          </View>
          <Text className="contact-aside-title">
            {c.asideTitle}
          </Text>
          <View className="contact-aside-bottom">
            <View className="aside-line" />
            <Text>{c.asideFoot}</Text>
          </View>
          <View className="aside-shape" aria-hidden="true" />
        </View>
      </View>
      <View className="contact-bottom content-wrap">
        <Text>{c.bottomA}</Text>
        <Text>{c.bottomB}</Text>
      </View>
    </View>
  );
}

