import { ProductCallout } from "../components/SiteFooter.jsx";
import { Text, View } from "../components/primitives.jsx";
import { useLanguage } from "../i18n.jsx";

function Principle({ number, title, children }) {
  return (
    <View className="principle-card">
      <Text className="principle-number">{number}</Text>
      <Text as="h2" className="principle-title">{title}</Text>
      <Text className="principle-copy">{children}</Text>
    </View>
  );
}

export default function AboutPage() {
  const a = useLanguage().t.about;
  return (
    <View as="main" className="inner-page">
      <View className="page-hero content-wrap about-hero">
        <Text className="section-kicker">{a.kicker}</Text>
        <Text as="h1" className="page-title">
          {a.title}
          <Text className="serif-accent dark-accent">{a.accent}</Text>
        </Text>
        <Text className="page-lede">
          {a.lede}
        </Text>
        <View className="about-visual">
          <View className="about-visual-copy">
            <Text className="about-visual-mark">W</Text>
            <Text className="about-visual-quote">
              {a.quote}
            </Text>
            <Text className="about-visual-caption">{a.caption}</Text>
          </View>
          <View className="about-visual-rings">
            <View className="about-ring ring-outer" />
            <View className="about-ring ring-middle" />
            <View className="about-ring ring-inner" />
            <View className="ring-core">W</View>
          </View>
        </View>
      </View>
      <View className="about-principles">
        <View className="content-wrap">
          <Text className="section-kicker">{a.principlesKicker}</Text>
          <View className="principle-grid">
            {a.principles.map((principle, index) => (
              <Principle key={index} number={`0${index + 1}`} title={principle.title}>
                {principle.body}
              </Principle>
            ))}
          </View>
        </View>
      </View>
      <ProductCallout />
    </View>
  );
}

