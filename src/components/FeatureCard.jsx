import { Text, View } from "./primitives.jsx";

export function FeatureCard({ number, title, description, icon, className = "" }) {
  return (
    <View className={`feature-card${className ? ` ${className}` : ""}`}>
      <View className="feature-card-top">
        <Text className="feature-number">{number}</Text>
        <Text className="feature-icon" aria-hidden="true">{icon}</Text>
      </View>
      <Text as="h3" className="feature-card-title">{title}</Text>
      <Text className="feature-card-copy">{description}</Text>
      <View className="feature-card-rule" />
    </View>
  );
}

