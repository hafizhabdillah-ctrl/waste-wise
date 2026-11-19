import { languages, T, useLanguage } from "../i18n.jsx";
import { PageLink, wrap } from "./ui.jsx";

export const pages = ["home", "features", "about", "contact"];

export function Brand({ className = "" }) {
  return (
    <PageLink
      page="home"
      aria-label="WasteWise"
      className={`inline-flex items-center gap-2.5 text-ink ${className}`}
    >
      <img src="/brand/wastewise-mark.svg" alt="" className="h-7 w-7 flex-none" />
      <span className="text-[17px] font-semibold leading-none tracking-[-0.02em]">WasteWise</span>
    </PageLink>
  );
}

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="radiogroup"
      aria-label={t.nav.languageLabel}
      className="relative flex flex-none items-center rounded-full bg-black/[0.05] p-[3px]"
    >
      <span
        aria-hidden="true"
        className={`absolute left-[3px] top-[3px] h-[26px] w-[38px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)] transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none ${
          lang === "en" ? "translate-x-[38px]" : ""
        }`}
      />
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          role="radio"
          aria-checked={lang === code}
          onClick={() => setLang(code)}
          className={`relative z-[1] flex h-[26px] w-[38px] cursor-pointer select-none items-center justify-center rounded-full text-[11px] font-semibold tracking-[0.06em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-leaf motion-reduce:transition-none ${
            lang === code ? "text-ink" : "text-graphite hover:text-ink"
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Header({ page }) {
  const { t } = useLanguage();
  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/80 backdrop-blur-xl backdrop-saturate-150">
      <div
        className={`${wrap} grid h-14 grid-cols-[1fr_auto_1fr] items-center mobile:h-auto mobile:grid-cols-[1fr_auto] mobile:gap-y-1 mobile:pt-2.5`}
      >
        <Brand className="justify-self-start" />
        <nav
          aria-label={t.nav.mainLabel}
          className="flex items-center gap-8 mobile:order-3 mobile:col-span-2 mobile:justify-between mobile:gap-0"
        >
          {pages.map((item) => (
            <PageLink
              key={item}
              page={item}
              aria-current={page === item ? "page" : undefined}
              className={`relative py-[17px] text-center text-[13px] transition-colors duration-200 hover:text-ink motion-reduce:transition-none mobile:py-3 ${
                page === item
                  ? "text-ink after:absolute after:inset-x-0 after:bottom-[-1px] after:h-px after:bg-ink"
                  : "text-ink/[0.72]"
              }`}
            >
              <T>{(d) => d.nav[item]}</T>
            </PageLink>
          ))}
        </nav>
        <div className="justify-self-end">
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
