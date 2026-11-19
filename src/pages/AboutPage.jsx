import { ProductCallout } from "../components/SiteFooter.jsx";
import { Kicker, PageAccent, PageLede, PageTitle, wrap } from "../components/ui.jsx";
import { useLanguage } from "../i18n.jsx";

const ring = "absolute rounded-full border";

function Principle({ number, title, children }) {
  return (
    <div className="border-t border-[#cdd7c9] pt-[19px]">
      <span className="text-[11px] tracking-[1px] text-[#8d9c8d]">{number}</span>
      <h2 className="mb-2.5 mt-[17px] text-[19px] font-semibold tracking-[-0.4px] text-[#244535]">
        {title}
      </h2>
      <p className="max-w-[310px] text-[13px] leading-[1.8] text-[#78867b]">{children}</p>
    </div>
  );
}

export default function AboutPage() {
  const a = useLanguage().t.about;
  return (
    <main className="bg-cream">
      <section className={`${wrap} pb-[78px] pt-[92px] mobile:pb-[55px] mobile:pt-[69px]`}>
        <Kicker>{a.kicker}</Kicker>
        <PageTitle>
          {a.title}
          <PageAccent>{a.accent}</PageAccent>
        </PageTitle>
        <PageLede>{a.lede}</PageLede>

        <div className="relative mt-16 flex min-h-[330px] items-center justify-between overflow-hidden bg-[#183b2d] bg-[radial-gradient(circle_at_75%_45%,rgba(164,199,144,0.15),transparent_25%)] px-[70px] py-[49px] text-[#f0f4e9] mobile:mt-[42px] mobile:min-h-[370px] mobile:flex-col mobile:items-start mobile:p-[27px]">
          <div className="relative z-[1]">
            <p className="font-serif text-[72px] leading-none text-[rgba(203,236,163,0.95)] mobile:text-[57px]">
              W
            </p>
            <p className="mt-[22px] whitespace-pre-line font-serif text-[30px] leading-[1.25] mobile:mt-[11px] mobile:text-2xl">
              {a.quote}
            </p>
            <p className="mt-5 text-[10px] tracking-[1.5px] text-[rgba(239,244,231,0.58)] mobile:mt-3">
              {a.caption}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="relative flex h-[260px] w-[260px] shrink-0 items-center justify-center mobile:absolute mobile:-bottom-[27px] mobile:-right-[30px] mobile:origin-bottom-right mobile:scale-[0.66]"
          >
            <div className={`${ring} h-[245px] w-[245px] border-[rgba(219,239,201,0.27)]`} />
            <div
              className={`${ring} h-[174px] w-[174px] border-dashed border-[rgba(219,239,201,0.37)]`}
            />
            <div className={`${ring} h-[105px] w-[105px] border-[rgba(219,239,201,0.58)]`} />
            <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-lime font-serif text-[26px] text-forest">
              W
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist pb-24 pt-[77px] mobile:py-[65px]">
        <div className={wrap}>
          <Kicker>{a.principlesKicker}</Kicker>
          <div className="mt-[33px] grid grid-cols-3 gap-11 mobile:mt-8 mobile:grid-cols-1 mobile:gap-[23px]">
            {a.principles.map((principle, index) => (
              <Principle key={index} number={`0${index + 1}`} title={principle.title}>
                {principle.body}
              </Principle>
            ))}
          </div>
        </div>
      </section>

      <ProductCallout />
    </main>
  );
}
