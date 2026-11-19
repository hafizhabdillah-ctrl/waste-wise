import { BinIllustration } from "../components/BinIllustration.jsx";
import { FeatureCard } from "../components/FeatureCard.jsx";
import { ProductCallout } from "../components/SiteFooter.jsx";
import { Accent, Button, Kicker, PageLink, SectionTitle, wrap } from "../components/ui.jsx";
import { useLanguage } from "../i18n.jsx";

const homeFeatureIcons = ["↘", "◉", "◒"];
const sectionAccent = "text-sage tracking-[-1.7px]";

function Step({ number, title, description }) {
  return (
    <div className="grid grid-cols-[45px_1fr_20px] items-start gap-3 border-b border-[#dce2d8] py-[23px]">
      <span className="pt-[3px] text-[11px] tracking-[0.8px] text-[#859486]">{number}</span>
      <div>
        <h3 className="mb-1.5 text-base font-semibold text-[#284736]">{title}</h3>
        <p className="text-[13px] leading-[1.6] text-[#7d897f]">{description}</p>
      </div>
      <span aria-hidden="true" className="text-[15px] text-[#8ca681]">
        ↗
      </span>
    </div>
  );
}

export default function HomePage() {
  const h = useLanguage().t.home;
  return (
    <main>
      <section className="relative grid min-h-[620px] grid-cols-[1fr_1.08fr] items-center overflow-hidden bg-forest bg-[radial-gradient(ellipse_at_75%_48%,rgba(52,94,69,0.42),transparent_38%)] px-[max(calc((100vw-1320px)/2),40px)] pb-[76px] pt-16 text-[#f4f6ed] tablet:min-h-[570px] tablet:grid-cols-[1fr_0.9fr] tablet:px-7 mobile:flex mobile:min-h-0 mobile:flex-col mobile:items-stretch mobile:px-5 mobile:pb-12 mobile:pt-[54px]">
        {/* decorative rings */}
        <div className="pointer-events-none absolute -right-[170px] -top-[340px] h-[740px] w-[740px] rounded-full border border-[rgba(216,238,192,0.055)]" />
        <div className="pointer-events-none absolute bottom-[-450px] right-[9%] h-[650px] w-[650px] rounded-full border border-[rgba(216,238,192,0.07)]" />

        <div className="relative z-[2] max-w-[530px] mobile:mx-auto mobile:w-[min(100%,500px)]">
          <p className="flex items-center gap-[9px] text-xs font-semibold uppercase tracking-[1.4px] text-[#adc1ad]">
            <span className="h-[7px] w-[7px] flex-none rounded-full bg-lime" />
            {h.eyebrow}
          </p>
          <h1 className="mb-[18px] mt-[25px] text-[clamp(54px,6.2vw,82px)] font-medium leading-[0.99] tracking-[-5.2px] tablet:text-[62px] mobile:mt-[22px] mobile:text-[clamp(53px,15vw,76px)] mobile:tracking-[-4px]">
            {h.heroA}
            <Accent>{h.heroAccentA}</Accent>
            <br />
            {h.heroB}
            <Accent>{h.heroAccentB}</Accent>
          </h1>
          <p className="max-w-[414px] text-base leading-[1.85] text-[rgba(244,246,237,0.69)] mobile:max-w-[450px] mobile:text-[15px]">
            {h.heroDescription}
          </p>
          <div className="mt-[31px] flex items-center gap-[26px]">
            <Button page="features" variant="light">
              {h.exploreFeatures}
            </Button>
            <PageLink page="contact" className="flex items-center gap-3 text-[13px] text-[#eef4e8]">
              <span>{h.letsTalk}</span>
              <span aria-hidden="true" className="text-lg text-lime">
                →
              </span>
            </PageLink>
          </div>
          <p className="mt-[47px] flex items-center gap-[11px] text-xs text-[rgba(244,246,237,0.48)] mobile:mt-7">
            <span className="h-px w-[25px] flex-none bg-lime/70" />
            {h.heroNote}
          </p>
        </div>

        <BinIllustration />

        <div className="absolute bottom-8 right-[max(calc((100vw-1320px)/2),40px)] flex items-center gap-[9px] text-[10px] tracking-[1px] text-[rgba(241,245,233,0.55)] tablet:right-7 mobile:bottom-[17px] mobile:right-5">
          <span className="text-lime">01</span>
          <span className="h-px w-[25px] bg-[rgba(241,245,233,0.31)]" />
          <span>04</span>
        </div>
      </section>

      <section
        className={`${wrap} grid grid-cols-[1.1fr_0.7fr] items-end gap-[100px] pb-[108px] pt-[117px] tablet:gap-[50px] mobile:grid-cols-1 mobile:gap-[25px] mobile:py-[76px]`}
      >
        <div>
          <Kicker>{h.introKicker}</Kicker>
          <SectionTitle>
            {h.introTitle}
            <Accent className={sectionAccent}>{h.introAccent}</Accent>
          </SectionTitle>
        </div>
        <p className="mb-[5px] max-w-[395px] text-[15px] leading-[1.9] text-[#738178] mobile:text-sm">
          {h.introCopy}
        </p>
      </section>

      <section className="bg-mist pb-[106px] pt-[93px] mobile:py-[75px]">
        <div className={wrap}>
          <div className="flex items-end justify-between gap-10 mobile:flex-col mobile:items-start mobile:gap-[18px]">
            <div>
              <Kicker>{h.featureKicker}</Kicker>
              <SectionTitle className="max-w-[610px]">
                {h.featureTitle}
                <Accent className="text-lime tracking-[-1.7px]">{h.featureAccent}</Accent>
              </SectionTitle>
            </div>
            <PageLink
              page="features"
              className="flex items-center gap-3 pb-[7px] text-[13px] text-[#496c51]"
            >
              <span>{h.seeAllFeatures}</span>
              <span aria-hidden="true">↗</span>
            </PageLink>
          </div>
          <div className="mt-[52px] grid grid-cols-3 gap-[18px] mobile:mt-8 mobile:grid-cols-1 mobile:gap-3">
            {h.features.map((feature, index) => (
              <FeatureCard
                key={index}
                number={`0${index + 1}`}
                title={feature.title}
                description={feature.description}
                icon={homeFeatureIcons[index]}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className={`${wrap} grid grid-cols-[0.8fr_1fr] gap-[100px] py-[118px] tablet:gap-[50px] mobile:grid-cols-1 mobile:gap-9 mobile:py-[76px]`}
      >
        <div className="self-start">
          <Kicker>{h.processKicker}</Kicker>
          <SectionTitle>
            {h.processTitle}
            <br />
            <Accent className={sectionAccent}>{h.processAccent}</Accent>
          </SectionTitle>
        </div>
        <div className="border-t border-[#dce2d8]">
          {h.steps.map((step, index) => (
            <Step key={index} number={`0${index + 1}`} {...step} />
          ))}
        </div>
      </section>

      <ProductCallout />
    </main>
  );
}
