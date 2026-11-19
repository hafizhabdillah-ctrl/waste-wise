import { useLanguage } from "../i18n.jsx";
import { Image, Text, View } from "./primitives.jsx";

export function BinIllustration() {
  const { t } = useLanguage();
  return (
    <View
      className="hero-art"
      accessibilityLabel={t.bin.illustrationLabel}
    >
      <View className="art-orbit orbit-one" />
      <View className="art-orbit orbit-two" />
      <View className="art-label label-left">
        <View className="label-dot organic-dot" />
        <View className="art-label-copy">
          <Text className="art-label-title">{t.bin.organic}</Text>
          <Text className="art-label-caption">{t.bin.organicCaption}</Text>
        </View>
      </View>
      <View className="art-label label-right">
        <View className="label-dot recycle-dot" />
        <View className="art-label-copy">
          <Text className="art-label-title">{t.bin.nonOrganic}</Text>
          <Text className="art-label-caption">{t.bin.nonOrganicCaption}</Text>
        </View>
      </View>
      <View className="bin-shadow" />
      <View className="smart-bin">
        <View className="bin-lid">
          <View className="lid-sensor">
            <View className="sensor-light" />
          </View>
        </View>
        <View className="bin-body">
          <View className="bin-front">
            <View className="bin-logo">
              <Image
                className="bin-logo-mark"
                source={{ uri: "/brand/wastewise-mark.svg" }}
                accessibilityLabel=""
                accessibilityElementsHidden
              />
              <Text className="bin-logo-name">wastewise</Text>
            </View>
            <View className="bin-status">
              <View className="status-light" />
              <Text className="status-text">{t.bin.status}</Text>
            </View>
            <View className="bin-seams">
              <View className="bin-seam" />
              <View className="bin-seam" />
            </View>
          </View>
          <View className="bin-side" />
        </View>
        <View className="bin-base" />
      </View>
      <View className="art-caption">
        <View className="caption-pulse" />
        <Text>{t.bin.caption}</Text>
      </View>
    </View>
  );
}

