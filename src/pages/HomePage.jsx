import { BinIllustration } from "../components/BinIllustration.jsx";
import { FeatureCard } from "../components/FeatureCard.jsx";
import { PageLink } from "../components/navigation.jsx";
import { ProductCallout } from "../components/SiteFooter.jsx";
import { Text, View } from "../components/primitives.jsx";
import { useLanguage } from "../i18n.jsx";

const homeFeatureIcons = ["↘", "◉", "◒"];

function Step({ number, title, description }) {
  return (
    <View className="step-row">
      <Text className="step-number">{number}</Text>
      <View className="step-copy">
        <Text as="h3" className="step-title">{title}</Text>
        <Text className="step-description">{description}</Text>
      </View>
      <Text className="step-arrow" aria-hidden="true">↗</Text>
    </View>
  );
}

export default function HomePage() {
  const { t } = useLanguage();
  const h = t.home;
  return (
    <View as="main">
      <View className="hero-section">
        <View className="hero-copy">
          <View className="eyebrow">
            <View className="eyebrow-dot" />
            <Text>{h.eyebrow}</Text>
          </View>
          <Text as="h1" className="hero-title">
            {h.heroA}
            <Text className="serif-accent">{h.heroAccentA}</Text>
            {"\n"}{h.heroB}
            <Text className="serif-accent">{h.heroAccentB}</Text>
          </Text>
          <Text className="hero-description">
            {h.heroDescription}
          </Text>
          <View className="hero-actions">
            <PageLink page="features" className="button button-light">
              <Text>{h.exploreFeatures}</Text>
              <Text className="arrow" aria-hidden="true">↗</Text>
            </PageLink>
            <PageLink page="contact" className="text-link">
              <Text>{h.letsTalk}</Text>
              <Text aria-hidden="true">→</Text>
            </PageLink>
          </View>
          <View className="hero-note">
            <View className="note-line" />
            <Text>{h.heroNote}</Text>
          </View>
        </View>
        <BinIllustration />
        <View className="hero-index">
          <Text>01</Text>
          <View className="index-line" />
          <Text>04</Text>
        </View>
      </View>

      <View className="intro-section content-wrap">
        <View className="section-heading">
          <Text className="section-kicker">{h.introKicker}</Text>
          <Text as="h2" className="section-title">
            {h.introTitle}
            <Text className="serif-accent dark-accent">{h.introAccent}</Text>
          </Text>
        </View>
        <Text className="intro-copy">
          {h.introCopy}
        </Text>
      </View>

      <View className="feature-section">
        <View className="content-wrap">
          <View className="feature-heading">
            <View className="feature-heading-copy">
              <Text className="section-kicker">{h.featureKicker}</Text>
              <Text as="h2" className="section-title feature-title">
                {h.featureTitle}
                <Text className="serif-accent">{h.featureAccent}</Text>
              </Text>
            </View>
            <PageLink page="features" className="feature-heading-link">
              <Text>{h.seeAllFeatures}</Text>
              <Text aria-hidden="true">↗</Text>
            </PageLink>
          </View>
          <View className="feature-grid">
            {h.features.map((feature, index) => (
              <FeatureCard
                key={index}
                number={`0${index + 1}`}
                title={feature.title}
                description={feature.description}
                icon={homeFeatureIcons[index]}
              />
            ))}
          </View>
        </View>
      </View>

      <View className="process-section content-wrap">
        <View className="process-intro">
          <Text className="section-kicker">{h.processKicker}</Text>
          <Text as="h2" className="section-title">
            {h.processTitle}{"\n"}
            <Text className="serif-accent dark-accent">{h.processAccent}</Text>
          </Text>
        </View>
        <View className="steps-list">
          {h.steps.map((step, index) => (
            <Step key={index} number={`0${index + 1}`} {...step} />
          ))}
        </View>
      </View>

      <ProductCallout />
    </View>
  );
}

