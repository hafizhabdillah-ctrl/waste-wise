import { Display, Eyebrow, Lede, ProductImage, Tile, wrap } from "../components/ui.jsx";
import { T, useLanguage } from "../i18n.jsx";

const email = "main.hafizh@gmail.com";

export default function ContactPage() {
  const { t } = useLanguage();
  return (
    <main>
      <section
        className={`${wrap} grid grid-cols-[1fr_1fr] items-center gap-16 py-[clamp(64px,9vw,120px)] tablet:grid-cols-1 tablet:gap-12`}
      >
        <div>
          <Eyebrow>
            <T>{(d) => d.contact.name}</T>
          </Eyebrow>
          <Display className="mt-2 text-[clamp(56px,7.4vw,104px)]">
            <T>{(d) => d.contact.title}</T>
          </Display>
          <Lede className="mt-6 max-w-[460px]">
            <T>{(d) => d.contact.lede}</T>
          </Lede>

          <div className="mt-12 border-t border-line pt-6">
            <p className="text-[15px] text-graphite">
              <T>{(d) => d.contact.emailLabel}</T>
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-1 inline-block break-all text-[clamp(24px,2.8vw,34px)] font-semibold tracking-[-0.02em] text-leaf hover:underline"
            >
              {email}
            </a>
            <p className="mt-3 text-xs text-graphite">
              <T>{(d) => d.contact.hint}</T>
            </p>
          </div>
        </div>

        <Tile className="aspect-[4/5] tablet:aspect-[4/3]">
          <ProductImage
            eager
            src="/images/bin-camera-tall.webp"
            alt={t.contact.imageAlt}
            className="absolute inset-0 h-full w-full object-cover object-left-bottom"
          />
        </Tile>
      </section>
    </main>
  );
}
