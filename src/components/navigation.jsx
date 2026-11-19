import { languages, useLanguage } from "../i18n.jsx";
import { PageLink, wrap } from "./ui.jsx";

export const pages = ["home", "features", "about", "contact"];

export function Brand() {
  return (
    <PageLink page="home" className="inline-flex items-center gap-2.5 text-[#f6f7ef]">
      <img
        src="/brand/wastewise-mark.svg"
        alt=""
        className="h-[34px] w-[34px] flex-none rounded-[9px] shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_6px_16px_-8px_rgba(200,239,120,0.55)]"
      />
      <span className="text-xl font-bold leading-none tracking-[-0.7px] mobile:text-lg">
        Waste<span className="text-lime">Wise</span>
      </span>
    </PageLink>
  );
}

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="radiogroup"
      aria-label={t.nav.languageLabel}
      className="relative flex items-center rounded-full border border-white/[0.18] bg-white/[0.04] p-[3px]"
    >
      <span
        aria-hidden="true"
        className={`absolute left-[3px] top-[3px] h-7 w-[42px] rounded-full bg-lime shadow-[0_4px_12px_-4px_rgba(200,239,120,0.6)] transition-transform duration-[280ms] ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none mobile:h-[26px] mobile:w-[38px] ${
          lang === "en" ? "translate-x-[42px] mobile:translate-x-[38px]" : ""
        }`}
      />
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          role="radio"
          aria-checked={lang === code}
          onClick={() => setLang(code)}
          className={`relative z-[1] flex h-7 w-[42px] cursor-pointer select-none items-center justify-center rounded-full text-xs font-bold tracking-[0.8px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime motion-reduce:transition-none mobile:h-[26px] mobile:w-[38px] ${
            lang === code ? "text-forest" : "text-[rgba(245,247,238,0.62)] hover:text-white"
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
    <header className="sticky top-0 z-50 h-[82px] bg-forest text-[#f5f7ee] mobile:h-auto">
      <div
        className={`${wrap} flex h-full items-center justify-between mobile:min-h-[72px] mobile:flex-wrap mobile:gap-2.5 mobile:py-[13px]`}
      >
        <Brand />
        <nav
          aria-label={t.nav.mainLabel}
          className="flex items-center gap-9 mobile:order-3 mobile:w-full mobile:justify-between mobile:gap-3.5 mobile:border-t mobile:border-white/10 mobile:pt-2"
        >
          {pages.map((item) => (
            <PageLink
              key={item}
              page={item}
              className={`relative py-[9px] text-sm transition-colors duration-[180ms] hover:text-white motion-reduce:transition-none ${
                page === item
                  ? "text-white after:absolute after:inset-x-0 after:bottom-px after:h-px after:bg-lime"
                  : "text-[rgba(245,247,238,0.67)]"
              }`}
            >
              <span aria-current={page === item ? "page" : undefined}>{t.nav[item]}</span>
            </PageLink>
          ))}
        </nav>
        <LanguageToggle />
      </div>
    </header>
  );
}
