import { useLanguage } from "../i18n.jsx";

const orbit =
  "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border";
const label =
  "absolute z-[2] flex items-start gap-2 border border-[rgba(241,247,232,0.15)] bg-[rgba(20,52,39,0.76)] px-[13px] py-[11px] backdrop-blur-[8px]";
const labelDot = "mt-1 h-1.5 w-1.5 flex-none rounded-full";
const labelTitle = "block text-[11px] font-semibold text-[#f4f5ec]";
const labelCaption = "mt-1 block text-[9px] text-[rgba(239,243,231,0.54)]";
const seam =
  "h-20 w-[35px] rounded border border-[rgba(64,83,68,0.18)] bg-[linear-gradient(145deg,rgba(243,246,236,0.18),rgba(103,120,104,0.05))]";

export function BinIllustration() {
  const { t } = useLanguage();
  return (
    <div
      role="img"
      aria-label={t.bin.illustrationLabel}
      className="relative isolate flex min-h-[475px] items-center justify-center tablet:scale-[0.82] mobile:mt-px mobile:min-h-[365px] mobile:scale-[0.84]"
    >
      {/* soft glow */}
      <div className="absolute left-1/2 top-1/2 z-[-2] h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,225,146,0.12),transparent_68%)]" />
      <div
        className={`${orbit} h-[380px] w-[380px] border-[rgba(211,235,190,0.12)] mobile:h-[330px] mobile:w-[330px]`}
      />
      <div
        className={`${orbit} h-[460px] w-[460px] border-dashed border-[rgba(211,235,190,0.09)] mobile:h-[390px] mobile:w-[390px]`}
      />

      <div className={`${label} left-[5px] top-[91px] mobile:-left-2`}>
        <span className={`${labelDot} bg-lime`} />
        <div>
          <span className={labelTitle}>{t.bin.organic}</span>
          <span className={labelCaption}>{t.bin.organicCaption}</span>
        </div>
      </div>
      <div className={`${label} -right-[5px] bottom-[84px] mobile:-right-2`}>
        <span className={`${labelDot} bg-[#9dc79e]`} />
        <div>
          <span className={labelTitle}>{t.bin.nonOrganic}</span>
          <span className={labelCaption}>{t.bin.nonOrganicCaption}</span>
        </div>
      </div>

      {/* floor shadow */}
      <div className="absolute bottom-[46px] left-1/2 z-[-1] h-[37px] w-[300px] -translate-x-1/2 rounded-full bg-[rgba(3,15,11,0.4)] blur-[15px]" />

      <div className="relative z-[1] mt-[45px] h-[320px] w-[220px] drop-shadow-[20px_30px_24px_rgba(0,0,0,0.25)] mobile:scale-[0.85]">
        {/* lid */}
        <div className="absolute -left-[9px] top-0 z-[3] h-[41px] w-[226px] rounded-[10px_10px_6px_6px] border border-[rgba(233,246,219,0.28)] bg-[linear-gradient(130deg,#d9e1d1,#aab9a8_52%,#8f9e91)] shadow-[inset_0_2px_3px_rgba(255,255,255,0.66),0_5px_8px_rgba(0,0,0,0.2)]">
          <div className="absolute left-1/2 top-[11px] flex h-[18px] w-[52px] -translate-x-1/2 items-center justify-center rounded-xl border border-[rgba(28,54,43,0.31)] bg-[#405b4d]">
            <div className="h-[3px] w-[18px] rounded bg-[#d0f091] shadow-[0_0_8px_rgba(200,239,120,0.8)]" />
          </div>
        </div>

        {/* body */}
        <div className="absolute left-0 top-[30px] flex h-[263px] w-[220px] overflow-hidden rounded-[8px_8px_14px_14px] border border-[rgba(208,228,205,0.21)] bg-[linear-gradient(105deg,#d7ddd1_0%,#bdc8b9_74%,#96a494_100%)]">
          <div className="relative flex w-[177px] shrink-0 flex-col items-center pt-[35px]">
            <div className="flex items-center gap-1.5">
              <img
                src="/brand/wastewise-mark.svg"
                alt=""
                className="h-4 w-4 rounded opacity-85"
              />
              <span className="text-xs font-semibold tracking-[-0.2px] text-[#526357]">
                wastewise
              </span>
            </div>
            <div className="mt-[17px] flex items-center gap-[5px]">
              <span className="h-1 w-1 flex-none rounded-full bg-[#70a06a]" />
              <span className="text-[7px] font-bold tracking-[0.8px] text-[#748075]">
                {t.bin.status}
              </span>
            </div>
            <div className="mt-[31px] flex w-[110px] justify-center gap-3.5 border-t border-[rgba(74,91,77,0.2)] pt-3">
              <div className={seam} />
              <div className={seam} />
            </div>
          </div>
          <div className="w-[43px] shrink-0 border-l border-[rgba(72,90,75,0.16)] bg-[linear-gradient(100deg,#9daa99,#879587)]" />
        </div>

        {/* base */}
        <div className="absolute bottom-1 left-[19px] h-3.5 w-[180px] rounded-[3px_3px_8px_8px] border border-[rgba(228,238,217,0.16)] bg-[#859387]" />
      </div>

      <div className="absolute bottom-5 flex items-center gap-2 text-[11px] tracking-[0.4px] text-[rgba(240,244,233,0.5)]">
        <span className="h-[5px] w-[5px] flex-none rounded-full bg-lime" />
        <span>{t.bin.caption}</span>
      </div>
    </div>
  );
}
