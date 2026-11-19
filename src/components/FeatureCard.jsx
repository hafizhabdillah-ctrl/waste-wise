// `large` is the bigger card on the Features page (6-column grid, each card spans 2).
export function FeatureCard({ number, title, description, icon, large = false, className = "" }) {
  return (
    <article
      className={`relative flex flex-col overflow-hidden bg-[#f8f8f2] px-[23px] pb-6 pt-[25px] ${
        large
          ? "col-span-2 min-h-[245px] mobile:col-auto mobile:min-h-[210px]"
          : "min-h-[232px] mobile:min-h-[197px]"
      } ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] tracking-[1px] text-[#8d9c8d]">{number}</span>
        <span
          aria-hidden="true"
          className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#dce5d2] text-base text-sage"
        >
          {icon}
        </span>
      </div>
      <h3
        className={`mb-[9px] font-semibold tracking-[-0.3px] text-[#244535] ${
          large ? "mt-[25px] text-[19px]" : "mt-[30px] text-lg mobile:mt-[21px]"
        }`}
      >
        {title}
      </h3>
      <p className="max-w-[270px] text-[13px] leading-[1.75] text-[#7c887e]">{description}</p>
      <div className="absolute inset-x-[23px] bottom-0 h-0.5 bg-[#c8dfb5]" />
    </article>
  );
}
