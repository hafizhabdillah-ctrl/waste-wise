import { FeatureCard } from "../components/FeatureCard.jsx";
import { PageLink } from "../components/navigation.jsx";
import { ProductCallout } from "../components/SiteFooter.jsx";
import { Text, View } from "../components/primitives.jsx";
import { useLanguage } from "../i18n.jsx";

const featureStyles = [
  { icon: "↘", className: "feature-auto-sort" },
  { icon: "◉", className: "feature-vision" },
  { icon: "◒", className: "feature-fullness" },
  { icon: "▦", className: "feature-dashboard" },
  { icon: "◌", className: "feature-notifications" },
];

function DashboardPreview() {
  const p = useLanguage().t.features.preview;
  return (
    <View className="dashboard-preview" accessibilityLabel={p.label}>
      <View className="dashboard-topbar">
        <View className="dashboard-brand">
          <View className="dashboard-brand-mark">W</View>
          <Text className="dashboard-brand-name">WasteWise</Text>
        </View>
        <View className="dashboard-connected">
          <View className="dashboard-connected-dot" />
          <Text>{p.connected}</Text>
        </View>
      </View>
      <View className="dashboard-heading">
        <View>
          <Text className="dashboard-eyebrow">{p.eyebrow}</Text>
          <Text as="h2" className="dashboard-title">{p.title}</Text>
        </View>
        <Text className="dashboard-date">{p.live}</Text>
      </View>
      <View className="dashboard-stats">
        <View className="dashboard-stat organic-stat">
          <View className="dashboard-stat-top">
            <Text>{p.organic}</Text>
            <Text className="dashboard-stat-icon">✳</Text>
          </View>
          <Text className="dashboard-stat-value">{p.status}</Text>
          <View className="dashboard-meter">
            <View className="dashboard-meter-fill organic-fill" />
          </View>
          <Text className="dashboard-stat-foot">{p.fullness}</Text>
        </View>
        <View className="dashboard-stat nonorganic-stat">
          <View className="dashboard-stat-top">
            <Text>{p.nonOrganic}</Text>
            <Text className="dashboard-stat-icon">↗</Text>
          </View>
          <Text className="dashboard-stat-value">{p.status}</Text>
          <View className="dashboard-meter">
            <View className="dashboard-meter-fill nonorganic-fill" />
          </View>
          <Text className="dashboard-stat-foot">{p.fullness}</Text>
        </View>
      </View>
      <View className="dashboard-alert">
        <View className="dashboard-alert-icon">!</View>
        <View className="dashboard-alert-copy">
          <Text className="dashboard-alert-title">{p.alertTitle}</Text>
          <Text className="dashboard-alert-caption">{p.alertCaption}</Text>
        </View>
        <Text className="dashboard-alert-arrow">↗</Text>
      </View>
    </View>
  );
}

export default function FeaturesPage() {
  const f = useLanguage().t.features;
  return (
    <View as="main" className="inner-page features-page">
      <View className="features-hero">
        <View className="content-wrap features-hero-inner">
          <View className="features-hero-copy">
            <Text className="section-kicker">{f.kicker}</Text>
            <Text as="h1" className="page-title">
              {f.title}
              <Text className="serif-accent dark-accent">WasteWise.</Text>
            </Text>
            <Text className="page-lede">
              {f.lede}
            </Text>
            <PageLink page="contact" className="button button-dark features-contact-link">
              <Text>{f.talkToUs}</Text>
              <Text className="arrow" aria-hidden="true">↗</Text>
            </PageLink>
          </View>
          <View className="features-hero-aside">
            <Text className="features-aside-index">WW / 05</Text>
            <Text className="features-aside-copy">
              {f.asideCopy}
            </Text>
            <View className="features-aside-orbit">
              <View className="features-aside-ring" />
              <View className="features-aside-ring" />
              <View className="features-aside-core">W</View>
            </View>
          </View>
        </View>
      </View>

      <View className="features-overview content-wrap">
        <View className="features-section-heading">
          <View>
            <Text className="section-kicker">{f.overviewKicker}</Text>
            <Text as="h2" className="section-title">
              {f.overviewTitle}
              <Text className="serif-accent dark-accent">{f.overviewAccent}</Text>
            </Text>
          </View>
          <Text className="features-heading-note">
            {f.overviewNote}
          </Text>
        </View>
        <View className="features-grid">
          {f.list.map((feature, index) => (
            <FeatureCard
              key={index}
              number={`0${index + 1}`}
              {...featureStyles[index]}
              {...feature}
            />
          ))}
        </View>
      </View>

      <View className="dashboard-section">
        <View className="content-wrap dashboard-section-inner">
          <View className="dashboard-section-copy">
            <Text className="section-kicker">{f.dashboardKicker}</Text>
            <Text as="h2" className="section-title">
              {f.dashboardTitle}
              <Text className="serif-accent dark-accent">{f.dashboardAccent}</Text>
            </Text>
            <Text className="dashboard-section-description">
              {f.dashboardDescription}
            </Text>
            <View className="dashboard-benefits">
              <View className="dashboard-benefit">
                <Text className="dashboard-benefit-mark">01</Text>
                <Text>{f.benefits[0]}</Text>
              </View>
              <View className="dashboard-benefit">
                <Text className="dashboard-benefit-mark">02</Text>
                <Text>{f.benefits[1]}</Text>
              </View>
            </View>
          </View>
          <DashboardPreview />
        </View>
      </View>

      <ProductCallout />
    </View>
  );
}

