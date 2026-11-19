import { FeatureCard } from "../components/FeatureCard.jsx";
import { ProductCallout } from "../components/SiteFooter.jsx";
import {
  Accent,
  Button,
  Kicker,
  PageAccent,
  PageLede,
  PageTitle,
  SectionTitle,
  wrap,
} from "../components/ui.jsx";
import { useLanguage } from "../i18n.jsx";

const featureIcons = ["↘", "◉", "◒", "▦", "◌"];
const sectionAccent = "text-sage tracking-[-1.7px]";

function DashboardStat({ label, icon, value, fill, foot }) {
  return (
    <div className="flex flex-col gap-3.5 border border-[#e1e7dc] bg-white p-3.5 mobile:gap-[11px] mobile:px-[9px] mobile:py-[11px]">
      <div className="flex items-center justify-between text-[9px] font-bold tracking-[0.7px] text-[#829182]">
        <span>{label}</span>
        <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#edf4e7] text-xs text-[#567d60]">
          {icon}
        </span>
      </div>
      <span className="text-sm font-semibold text-[#355342]">{value}</span>
      <div className="h-[5px] overflow-hidden rounded-md bg-[#edf0e9]">
        <div className={`h-full rounded-[inherit] ${fill}`} />
      </div>
      <span className="text-[10px] text-[#8a968a]">{foot}</span>
    </div>
  );
}

function DashboardPreview() {
  const p = useLanguage().t.features.preview;
  return (
    <figure
      aria-label={p.label}
      className="flex flex-col gap-[22px] border border-[#d9e2d4] bg-[#f8f8f2] p-6 shadow-[0_16px_42px_rgba(37,64,44,0.07)] mobile:gap-[18px] mobile:p-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#24543b] font-serif text-[15px] text-[#eef5e5]">
            W
          </span>
          <span className="text-[13px] font-semibold text-[#274536]">WasteWise</span>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] font-bold tracking-[0.7px] text-[#5d8a64]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7bb37b] shadow-[0_0_0_3px_rgba(123,179,123,0.13)]" />
          <span>{p.connected}</span>
        </div>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[9px] tracking-[1px] text-[#8a9b8b]">{p.eyebrow}</p>
          <h2 className="mt-[7px] text-[22px] font-semibold tracking-[-0.5px] text-[#244535]">
            {p.title}
          </h2>
        </div>
        <span className="bg-[#edf2e8] px-2 py-1.5 text-[9px] tracking-[0.7px] text-[#748a78]">
          {p.live}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-[11px] mobile:gap-2">
        <DashboardStat
          label={p.organic}
          icon="✳"
          value={p.status}
          fill="w-[56%] bg-[#9dc58c]"
          foot={p.fullness}
        />
        <DashboardStat
          label={p.nonOrganic}
          icon="↗"
          value={p.status}
          fill="w-[37%] bg-[#95b9a2]"
          foot={p.fullness}
        />
      </div>

      <div className="flex items-center justify-between gap-3 border border-[#e1e7dc] bg-[#f4f6ef] p-3">
        <span className="flex h-[25px] w-[25px] flex-none items-center justify-center rounded-full bg-[#e6efd9] text-[13px] text-[#6a805a]">
          !
        </span>
        <div className="flex flex-1 flex-col gap-1">
          <span className="text-[11px] font-semibold text-[#425f4c]">{p.alertTitle}</span>
          <span className="text-[10px] text-[#8a968a]">{p.alertCaption}</span>
        </div>
        <span className="text-sm text-[#7c9677]">↗</span>
      </div>
    </figure>
  );
}

export default function FeaturesPage() {
  const f = useLanguage().t.features;
  return (
    <main className="bg-cream">
      <section className="relative overflow-hidden bg-[#e8eee1] bg-[radial-gradient(ellipse_at_82%_34%,rgba(166,201,140,0.17),transparent_34%)]">
        <div
          className={`${wrap} grid min-h-[490px] grid-cols-[1.15fr_0.65fr] items-center gap-20 py-[73px] tablet:grid-cols-[1fr_0.7fr] tablet:gap-[35px] mobile:grid-cols-1 mobile:gap-[30px] mobile:pb-[45px] mobile:pt-16`}
        >
          <div className="flex flex-col items-start">
            <Kicker>{f.kicker}</Kicker>
            <PageTitle className="max-w-[720px] text-[clamp(47px,6vw,75px)] mobile:text-[47px]">
              {f.title}
              <PageAccent>WasteWise.</PageAccent>
            </PageTitle>
            <PageLede className="max-w-[550px]">{f.lede}</PageLede>
            <Button page="contact" className="mt-[25px]">
              {f.talkToUs}
            </Button>
          </div>

          <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#193d2e] p-[23px] text-[#eef4e9] mobile:min-h-[210px]">
            <span className="relative z-[1] text-[11px] tracking-[1.4px] text-[rgba(235,244,224,0.64)]">
              WW / 05
            </span>
            <p className="relative z-[1] max-w-[245px] font-serif text-[26px] leading-[1.35] text-[#eff4e9]">
              {f.asideCopy}
            </p>
            <div
              aria-hidden="true"
              className="absolute -bottom-[129px] -right-[42px] flex h-[280px] w-[280px] items-center justify-center rounded-full border border-[rgba(220,239,199,0.13)]"
            >
              <div className="absolute h-[77%] w-[77%] rounded-full border border-[rgba(220,239,199,0.15)]" />
              <div className="absolute h-[52%] w-[52%] rounded-full border border-[rgba(220,239,199,0.15)]" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lime font-serif text-[22px] text-[#153528]">
                W
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${wrap} pb-[103px] pt-[94px] mobile:py-[67px]`}>
        <div className="flex items-end justify-between gap-[45px] mobile:flex-col mobile:items-start mobile:gap-[15px]">
          <div>
            <Kicker>{f.overviewKicker}</Kicker>
            <SectionTitle>
              {f.overviewTitle}
              <Accent className={sectionAccent}>{f.overviewAccent}</Accent>
            </SectionTitle>
          </div>
          <p className="mb-[5px] max-w-[300px] text-sm leading-[1.8] text-muted">
            {f.overviewNote}
          </p>
        </div>
        <div className="mt-11 grid grid-cols-6 gap-4 mobile:mt-7 mobile:grid-cols-1 mobile:gap-3">
          {f.list.map((feature, index) => (
            <FeatureCard
              key={index}
              large
              number={`0${index + 1}`}
              icon={featureIcons[index]}
              // Center the second row: the 4th card starts in column 2.
              className={index === 3 ? "col-start-2 mobile:col-start-auto" : ""}
              {...feature}
            />
          ))}
        </div>
      </section>

      <section className="bg-mist py-[95px] mobile:py-[67px]">
        <div
          className={`${wrap} grid grid-cols-[0.82fr_1.18fr] items-center gap-[65px] tablet:grid-cols-1 tablet:gap-[38px]`}
        >
          <div>
            <Kicker>{f.dashboardKicker}</Kicker>
            <SectionTitle>
              {f.dashboardTitle}
              <Accent className={sectionAccent}>{f.dashboardAccent}</Accent>
            </SectionTitle>
            <p className="mt-[18px] max-w-[400px] text-sm leading-[1.85] text-[#738178]">
              {f.dashboardDescription}
            </p>
            <div className="mt-[25px] border-t border-[#d5ddd1]">
              {f.benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 border-b border-[#d5ddd1] py-3.5 text-xs leading-[1.6] text-[#536b5b]"
                >
                  <span className="shrink-0 text-[10px] tracking-[0.7px] text-[#78927a]">
                    0{index + 1}
                  </span>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <ProductCallout />
    </main>
  );
}
