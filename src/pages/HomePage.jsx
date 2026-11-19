import { useCallback, useEffect, useRef, useState } from "react";
import { DashboardMock } from "../components/Mocks.jsx";
import { Callout } from "../components/SiteFooter.jsx";
import {
  Display,
  Eyebrow,
  Headline,
  PillButton,
  ProductImage,
  Tile,
  wrap,
} from "../components/ui.jsx";
import { T, useLanguage } from "../i18n.jsx";

const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="relative mx-auto flex h-[min(calc(100svh-57px),960px)] min-h-[620px] justify-center tablet:min-h-[560px] mobile:h-auto mobile:min-h-0 mobile:flex-col">
        <ProductImage
          eager
          src="/images/bin-angle.webp"
          alt={t.home.heroImageAlt}
          className="h-full w-auto max-w-none pt-8 [mask-image:linear-gradient(to_bottom,#000_58%,transparent_94%)] mobile:mx-auto mobile:h-[min(125vw,560px)] mobile:pt-4"
        />
        <div
          className={`${wrap} absolute inset-x-0 bottom-0 flex items-end justify-between gap-8 pb-[clamp(40px,6vh,64px)] tablet:flex-col tablet:items-start tablet:gap-6 mobile:static mobile:-mt-20 mobile:pb-12`}
        >
          <div>
            <Eyebrow>WasteWise</Eyebrow>
            <Display className="mt-1 text-[clamp(56px,8vw,112px)]">
              <T>{(d) => d.home.heroTitle}</T>
            </Display>
          </div>
          <div className="mb-3 flex flex-none items-center gap-4 rounded-full bg-[#e8e8ed]/80 py-1.5 pl-6 pr-1.5 backdrop-blur-md tablet:mb-0">
            <span className="text-[15px] font-medium text-ink">
              <T>{(d) => d.home.heroTag}</T>
            </span>
            <PillButton page="features" size="sm">
              <T>{(d) => d.home.heroCta}</T>
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className={`${wrap} py-[clamp(96px,14vw,190px)] text-center`}>
      <p className="mx-auto max-w-[980px] text-[clamp(32px,4.8vw,64px)] font-semibold leading-[1.1] tracking-[-0.035em]">
        <T>
          {(d) => (
            <>
              <span className="text-ink">{d.home.statementA}</span>{" "}
              <span className="text-graphite">{d.home.statementB}</span>
            </>
          )}
        </T>
      </p>
    </section>
  );
}

// Close-up crops are cut through the product, so each one is pinned to the tile
// edge it was cut along and bleeds off it instead of ending mid-tile.
const highlightVisuals = [
  {
    kind: "photo",
    src: "/images/bin-camera.webp",
    frame: "items-end justify-start",
    className: "max-h-full max-w-full",
  },
  {
    kind: "photo",
    src: "/images/bin-lid.webp",
    frame: "items-end justify-center px-10 pt-10 mobile:px-6",
    className: "max-h-full max-w-full",
  },
  {
    kind: "photo",
    src: "/images/bin-front.webp",
    frame: "items-center justify-center p-10 tablet:pt-0",
    className: "h-full max-w-full",
  },
  { kind: "dashboard", frame: "items-center justify-center p-8 tablet:pt-0" },
];

function HighlightTile({ index, visual }) {
  const dark = visual.kind === "dashboard";
  return (
    <Tile
      as="li"
      tone={dark ? "dark" : "light"}
      className="grid h-[min(680px,74vh)] min-h-[520px] w-full flex-none snap-start grid-cols-[1.15fr_0.85fr] tablet:w-[92%] tablet:grid-cols-1 tablet:grid-rows-[auto_1fr] mobile:h-[470px] mobile:min-h-0"
      aria-roledescription="slide"
      aria-label={`${index + 1} / ${highlightVisuals.length}`}
    >
      <div className={`flex min-h-0 tablet:order-2 ${visual.frame}`}>
        {dark ? (
          <DashboardMock className="mobile:w-[270px]" />
        ) : (
          <ProductImage src={visual.src} alt="" className={`object-contain ${visual.className}`} />
        )}
      </div>
      <p
        className={`self-center pr-14 text-[clamp(26px,2.8vw,38px)] font-semibold leading-[1.15] tracking-[-0.025em] tablet:self-start tablet:px-8 tablet:pt-10 mobile:px-6 mobile:pt-8 mobile:text-[26px] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        <T>{(d) => d.home.highlights[index]}</T>
      </p>
    </Tile>
  );
}

function Highlights() {
  const { t } = useLanguage();
  const scroller = useRef(null);
  const [active, setActive] = useState(0);
  const count = highlightVisuals.length;

  const padding = () => parseFloat(getComputedStyle(scroller.current).scrollPaddingLeft) || 0;

  useEffect(() => {
    const el = scroller.current;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const pad = padding();
        let best = 0;
        let bestDistance = Infinity;
        [...el.children].forEach((child, i) => {
          const distance = Math.abs(child.offsetLeft - pad - el.scrollLeft);
          if (distance < bestDistance) {
            bestDistance = distance;
            best = i;
          }
        });
        setActive(best);
      });
    };
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goTo = useCallback((i) => {
    const el = scroller.current;
    const target = el.children[Math.max(0, Math.min(count - 1, i))];
    el.scrollTo({
      left: target.offsetLeft - padding(),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [count]);

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full bg-mist text-xl text-ink transition-colors hover:bg-[#e8e8ed] disabled:cursor-default disabled:text-ink/25 disabled:hover:bg-mist";

  return (
    <section aria-roledescription="carousel" aria-label={t.home.highlightsLabel} className="pb-[clamp(80px,10vw,140px)]">
      <ul
        ref={scroller}
        className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[max(32px,calc((100%-1180px)/2))] px-[max(32px,calc((100%-1180px)/2))] [scrollbar-width:none] mobile:gap-3 mobile:scroll-px-4 mobile:px-4 [&::-webkit-scrollbar]:hidden"
      >
        {highlightVisuals.map((visual, index) => (
          <HighlightTile key={index} index={index} visual={visual} />
        ))}
      </ul>
      <div className="mt-7 flex items-center justify-center gap-3">
        <button type="button" className={arrow} onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={t.home.prev}>
          ‹
        </button>
        <div className="flex h-11 items-center gap-2.5 rounded-full bg-mist px-5">
          {highlightVisuals.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${t.home.goTo} ${i + 1}`}
              aria-current={active === i ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                active === i ? "w-8 bg-ink/80" : "w-2 bg-ink/30 hover:bg-ink/50"
              }`}
            />
          ))}
        </div>
        <button type="button" className={arrow} onClick={() => goTo(active + 1)} disabled={active === count - 1} aria-label={t.home.next}>
          ›
        </button>
      </div>
    </section>
  );
}

const views = [
  { key: "angle", src: "/images/bin-angle.webp", className: "h-full" },
  { key: "front", src: "/images/bin-front.webp", className: "h-full" },
  { key: "top", src: "/images/bin-lid.webp", className: "w-[min(86%,820px)]" },
];

function CloserLook() {
  const { t } = useLanguage();
  const [view, setView] = useState("angle");
  return (
    <section className={`${wrap} pb-[clamp(80px,10vw,140px)]`}>
      <Headline className="mb-10 mobile:mb-7">
        <T>{(d) => d.home.closerTitle}</T>
      </Headline>
      <Tile className="h-[min(820px,86vh)] min-h-[560px] mobile:h-[520px] mobile:min-h-0">
        {views.map((item) => (
          <div
            key={item.key}
            className={`absolute inset-0 flex items-center justify-center pb-24 pt-10 transition-opacity duration-500 motion-reduce:transition-none ${
              view === item.key ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={view === item.key ? undefined : true}
          >
            <ProductImage
              src={item.src}
              alt={t.home.viewAlts[item.key]}
              className={`max-h-full max-w-full object-contain ${item.className}`}
            />
          </div>
        ))}
        <div
          role="radiogroup"
          aria-label={t.home.viewsLabel}
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-white/75 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.06)] backdrop-blur-md"
        >
          {views.map((item) => (
            <button
              key={item.key}
              type="button"
              role="radio"
              aria-checked={view === item.key}
              onClick={() => setView(item.key)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none mobile:px-4 ${
                view === item.key ? "bg-ink text-white" : "text-ink/70 hover:text-ink"
              }`}
            >
              <T>{(d) => d.home.views[item.key]}</T>
            </button>
          ))}
        </div>
      </Tile>
    </section>
  );
}

function Steps() {
  return (
    <section className="bg-mist py-[clamp(88px,11vw,150px)]">
      <div className={wrap}>
        <Headline>
          <T>{(d) => d.home.stepsTitle}</T>
        </Headline>
        <ol className="mt-14 grid grid-cols-3 gap-6 tablet:grid-cols-1 tablet:gap-4 mobile:mt-9">
          {[0, 1, 2].map((i) => (
            <li key={i} className="rounded-[24px] bg-white p-8 mobile:p-6">
              <span className="text-[56px] font-semibold leading-none tracking-[-0.04em] text-leaf">
                {i + 1}
              </span>
              <h3 className="mt-10 text-[24px] font-semibold tracking-[-0.02em] text-ink mobile:mt-6">
                <T>{(d) => d.home.steps[i].title}</T>
              </h3>
              <p className="mt-2 text-[17px] leading-[1.5] text-graphite">
                <T>{(d) => d.home.steps[i].body}</T>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Statement />
      <Highlights />
      <CloserLook />
      <Steps />
      <Callout />
    </main>
  );
}
