import { Brand, pages } from "./navigation.jsx";
import { T } from "../i18n.jsx";
import { Headline, PageLink, PillButton, wrap } from "./ui.jsx";

export function Callout() {
  return (
    <section className={`${wrap} py-[clamp(96px,12vw,160px)] text-center`}>
      <Headline className="mx-auto max-w-[840px]">
        <T>{(d) => d.callout.title}</T>
      </Headline>
      <PillButton page="contact" className="mt-9">
        <T>{(d) => d.callout.button}</T>
      </PillButton>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-mist text-xs text-graphite">
      <div
        className={`${wrap} flex items-center justify-between gap-8 border-b border-line py-8 mobile:flex-col mobile:items-start mobile:gap-5`}
      >
        <div className="flex items-center gap-4 mobile:flex-col mobile:items-start mobile:gap-3">
          <Brand />
          <p className="text-[13px]">
            <T>{(d) => d.footer.tagline}</T>
          </p>
        </div>
        <nav className="flex gap-6">
          {pages.map((item) => (
            <PageLink key={item} page={item} className="text-center text-[13px] text-ink/80 hover:text-ink">
              <T>{(d) => d.nav[item]}</T>
            </PageLink>
          ))}
        </nav>
      </div>
      <div className={`${wrap} flex justify-between gap-4 py-5 mobile:flex-col mobile:gap-1.5`}>
        <p>© 2026 WasteWise</p>
        <p className="text-right mobile:text-left">
          <T>{(d) => d.footer.madeFor}</T>
        </p>
      </div>
    </footer>
  );
}
