import { DashboardMock, FullnessMock, NotificationMock } from "../components/Mocks.jsx";
import { Callout } from "../components/SiteFooter.jsx";
import { Display, Eyebrow, Lede, ProductImage, Tile, wrap } from "../components/ui.jsx";
import { T, useLanguage } from "../i18n.jsx";

function FeatureText({ index, dark = false, className = "" }) {
  return (
    <div className={className}>
      <span className={`text-sm font-semibold ${dark ? "text-lime" : "text-leaf"}`}>
        0{index + 1}
      </span>
      <h2
        className={`mt-3 text-[clamp(28px,3vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        <T>{(d) => d.features.list[index].title}</T>
      </h2>
      <p
        className={`mt-3 max-w-[420px] text-[17px] leading-[1.5] ${
          dark ? "text-white/70" : "text-graphite"
        }`}
      >
        <T>{(d) => d.features.list[index].body}</T>
      </p>
    </div>
  );
}

/**
 * Half-width tile: text on top, visual filling the rest. `bleed` pins a cropped
 * photo to the tile's bottom-left corner so its cut edges run off the tile.
 */
function FeatureCard({ index, tone, bleed = false, children }) {
  return (
    <Tile
      tone={tone}
      className="flex min-h-[640px] flex-col p-12 tablet:min-h-[560px] mobile:min-h-[500px] mobile:p-7"
    >
      <FeatureText index={index} dark={tone === "dark"} />
      <div
        className={`flex flex-1 pt-10 ${
          bleed
            ? "-mb-12 -ml-12 items-end justify-start mobile:-mb-7 mobile:-ml-7"
            : "items-center justify-center"
        }`}
      >
        {children}
      </div>
    </Tile>
  );
}

export default function FeaturesPage() {
  const { t } = useLanguage();
  return (
    <main>
      <section className={`${wrap} pt-[clamp(64px,9vw,120px)] text-center`}>
        <Eyebrow>
          <T>{(d) => d.features.name}</T>
        </Eyebrow>
        <Display className="mx-auto mt-2 max-w-[900px] text-[clamp(44px,6.4vw,88px)]">
          <T>{(d) => d.features.title}</T>
        </Display>
        <Lede className="mx-auto mt-5 max-w-[560px]">
          <T>{(d) => d.features.lede}</T>
        </Lede>
      </section>

      <div className="mx-auto mt-6 h-[min(760px,80vh)] min-h-[520px] max-w-[1200px] mobile:h-[480px] mobile:min-h-0">
        <ProductImage
          eager
          src="/images/bin-angle.webp"
          alt={t.features.imageAlt}
          className="mx-auto h-full w-auto max-w-none [mask-image:linear-gradient(to_bottom,#000_70%,transparent_98%)]"
        />
      </div>

      <section className={`${wrap} grid gap-5 pt-[clamp(48px,6vw,80px)] mobile:gap-3`}>
        <Tile className="grid min-h-[600px] grid-cols-[0.8fr_1.2fr] items-center gap-8 p-12 tablet:grid-cols-1 tablet:p-8 mobile:min-h-0 mobile:p-7">
          <FeatureText index={0} />
          <ProductImage
            src="/images/bin-lid.webp"
            alt=""
            className="-mb-12 w-full max-w-[680px] self-end justify-self-center tablet:-mb-8 mobile:-mb-7"
          />
        </Tile>

        <div className="grid grid-cols-2 gap-5 tablet:grid-cols-1 mobile:gap-3">
          <FeatureCard index={1} bleed>
            <ProductImage src="/images/bin-camera.webp" alt="" className="w-[94%]" />
          </FeatureCard>
          <FeatureCard index={2}>
            <FullnessMock />
          </FeatureCard>
          <FeatureCard index={3} tone="dark">
            <DashboardMock className="mobile:w-[270px]" />
          </FeatureCard>
          <FeatureCard index={4}>
            <NotificationMock />
          </FeatureCard>
        </div>
      </section>

      <Callout />
    </main>
  );
}
