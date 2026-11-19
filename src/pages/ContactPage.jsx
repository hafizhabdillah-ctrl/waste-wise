import { Kicker, PageAccent, PageLede, PageTitle, wrap } from "../components/ui.jsx";
import { useLanguage } from "../i18n.jsx";

const asideRing = "absolute rounded-full border border-[rgba(224,240,207,0.1)]";

export default function ContactPage() {
  const c = useLanguage().t.contact;
  return (
    <main className="min-h-[570px] bg-cream">
      <section
        className={`${wrap} grid grid-cols-[1.1fr_0.75fr] items-center gap-[100px] pb-[70px] pt-[90px] tablet:gap-[45px] mobile:grid-cols-1 mobile:gap-10 mobile:pb-12 mobile:pt-[68px]`}
      >
        <div>
          <Kicker>{c.kicker}</Kicker>
          <PageTitle className="max-w-[820px] text-[clamp(45px,5.2vw,66px)] mobile:text-[49px]">
            {c.title}
            <PageAccent>{c.accent}</PageAccent>
          </PageTitle>
          <PageLede className="max-w-[440px]">{c.lede}</PageLede>

          <div className="mt-[31px] flex items-start gap-[15px] border-t border-[#dbe1d8] pt-[22px]">
            <div
              aria-hidden="true"
              className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-full bg-[#e5eddb] text-[17px] text-[#56785b]"
            >
              ✳
            </div>
            <div>
              <p className="mb-[5px] mt-px text-xs font-semibold text-[#587362]">{c.sayHello}</p>
              <p className="text-[17px] font-semibold text-[#203d2f]">hello@wastewise.example</p>
              <p className="mt-1.5 text-[11px] text-[#88948b]">{c.hint}</p>
            </div>
          </div>
        </div>

        <aside className="relative flex min-h-[345px] flex-col justify-between overflow-hidden bg-[#1b4231] bg-[radial-gradient(circle_at_90%_92%,rgba(191,224,153,0.2),transparent_33%)] p-[25px] text-[#edf2e8] mobile:min-h-[290px]">
          <div className="relative z-[1] flex items-center justify-between">
            <span className="text-[10px] tracking-[1.2px] text-[rgba(239,244,230,0.6)]">
              WASTEWISE / 01
            </span>
            <span className="text-xl text-lime">↗</span>
          </div>
          <p className="relative z-[1] my-[25px] max-w-[260px] font-serif text-[34px] leading-[1.18]">
            {c.asideTitle}
          </p>
          <div className="relative z-[1] flex items-center gap-2.5 text-[11px] text-[rgba(239,244,230,0.63)]">
            <span className="h-px w-[26px] bg-lime" />
            <span>{c.asideFoot}</span>
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-[144px] -right-[87px] h-[300px] w-[300px] rounded-full border border-[rgba(224,240,207,0.12)]"
          >
            <div className={`${asideRing} inset-[30px]`} />
            <div className={`${asideRing} inset-[63px]`} />
          </div>
        </aside>
      </section>

      <div
        className={`${wrap} flex justify-between border-t border-[#dfe4dc] pb-[35px] pt-5 text-[13px] text-[#79867c] mobile:flex-col mobile:gap-2`}
      >
        <p>{c.bottomA}</p>
        <p className="font-serif text-[17px] italic text-[#42634d]">{c.bottomB}</p>
      </div>
    </main>
  );
}
