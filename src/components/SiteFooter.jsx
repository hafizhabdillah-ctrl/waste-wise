import { Brand, pages } from "./navigation.jsx";
import { useLanguage } from "../i18n.jsx";
import { Accent, Button, Kicker, PageLink, wrap } from "./ui.jsx";

export function ProductCallout() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-[#dfe9d6] text-[#f4f6ed]">
      <div
        className={`${wrap} relative flex min-h-[255px] items-center justify-between gap-10 py-[52px] mobile:min-h-[290px] mobile:flex-col mobile:items-start mobile:justify-center mobile:gap-6 mobile:py-[55px]`}
      >
        <div>
          <Kicker>{t.callout.kicker}</Kicker>
          <h2 className="relative z-[1] max-w-[620px] text-[clamp(34px,4vw,47px)] font-medium leading-[1.12] tracking-[-2px] text-ink mobile:text-[38px]">
            {t.callout.title}
            <Accent className="text-sage tracking-[-2.6px]">{t.callout.accent}</Accent>
          </h2>
        </div>
        <Button page="contact">{t.callout.button}</Button>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[125px] right-[4%] font-serif text-[360px] leading-none text-[rgba(67,104,75,0.055)]"
        >
          W
        </div>
      </div>
    </section>
  );
}

const footerLabel = "mb-[7px] text-[11px] uppercase tracking-[1.2px] text-[#91a495]";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="bg-forest-deep pt-[65px] text-[#edf2e8]">
      <div
        className={`${wrap} grid grid-cols-[1.2fr_0.6fr_0.8fr] gap-[70px] pb-12 tablet:gap-[35px] mobile:grid-cols-2 mobile:gap-x-5 mobile:gap-y-9 mobile:pb-[38px]`}
      >
        <div>
          <Brand />
          <p className="mt-[18px] whitespace-pre-line text-[13px] leading-[1.8] text-[rgba(237,242,232,0.53)]">
            {t.footer.tagline}
          </p>
        </div>
        <div className="flex flex-col items-start gap-[11px]">
          <p className={footerLabel}>{t.footer.explore}</p>
          {pages.map((item) => (
            <PageLink
              key={item}
              page={item}
              className="text-[13px] text-[rgba(237,242,232,0.7)] hover:text-lime"
            >
              {t.nav[item]}
            </PageLink>
          ))}
        </div>
        <div className="flex flex-col items-start mobile:col-span-full">
          <p className={footerLabel}>WASTEWISE / 2026</p>
          <p className="mt-0.5 max-w-[190px] text-[13px] leading-[1.8] text-[rgba(237,242,232,0.58)]">
            {t.footer.note}
          </p>
        </div>
      </div>
      <div
        className={`${wrap} flex justify-between border-t border-[rgba(237,242,232,0.11)] py-[17px] text-[11px] text-[rgba(237,242,232,0.43)] mobile:gap-3 mobile:text-[10px]`}
      >
        <p>© 2026 WasteWise</p>
        <p>{t.footer.madeFor}</p>
      </div>
    </footer>
  );
}
