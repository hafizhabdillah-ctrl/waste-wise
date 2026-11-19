import { Callout } from "../components/SiteFooter.jsx";
import { Display, Eyebrow, Headline, Lede, ProductImage, Tile, wrap } from "../components/ui.jsx";
import { T, useLanguage } from "../i18n.jsx";

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <main>
      <section className={`${wrap} pb-[clamp(56px,7vw,96px)] pt-[clamp(64px,9vw,120px)] text-center`}>
        <Eyebrow>
          <T>{(d) => d.about.name}</T>
        </Eyebrow>
        <Display className="mx-auto mt-2 max-w-[1000px] text-[clamp(40px,5.8vw,80px)]">
          <T>{(d) => d.about.title}</T>
        </Display>
        <Lede className="mx-auto mt-6 max-w-[640px]">
          <T>{(d) => d.about.lede}</T>
        </Lede>
      </section>

      <section className={wrap}>
        <Tile className="grid min-h-[680px] grid-cols-2 items-center tablet:grid-cols-1 mobile:min-h-0">
          <div className="p-14 tablet:p-8 tablet:pb-0 mobile:p-7 mobile:pb-0">
            <p className="text-[clamp(34px,4.4vw,60px)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
              <T>{(d) => d.about.quote}</T>
            </p>
            <p className="mt-6 text-[15px] text-graphite">
              <T>{(d) => d.about.quoteCaption}</T>
            </p>
          </div>
          <div className="flex h-full max-h-[680px] items-end justify-center pt-10 tablet:h-[520px] mobile:h-[420px]">
            <ProductImage
              src="/images/bin-front.webp"
              alt={t.about.imageAlt}
              className="h-full w-auto object-contain"
            />
          </div>
        </Tile>
      </section>

      <section className={`${wrap} pt-[clamp(88px,11vw,150px)]`}>
        <Headline>
          <T>{(d) => d.about.principlesTitle}</T>
        </Headline>
        <div className="mt-12 grid grid-cols-3 gap-10 tablet:grid-cols-1 tablet:gap-8 mobile:mt-8">
          {[0, 1, 2].map((i) => (
            <div key={i} className="border-t border-line pt-6">
              <span className="text-sm font-semibold text-leaf">0{i + 1}</span>
              <h3 className="mt-4 text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
                <T>{(d) => d.about.principles[i].title}</T>
              </h3>
              <p className="mt-3 text-[17px] leading-[1.5] text-graphite">
                <T>{(d) => d.about.principles[i].body}</T>
              </p>
            </div>
          ))}
        </div>
      </section>

      <Callout />
    </main>
  );
}
