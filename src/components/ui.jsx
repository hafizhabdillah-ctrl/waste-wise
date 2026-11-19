// Shared building blocks. Repeated Tailwind class lists live here as components
// so pages stay readable.

export const wrap =
  "mx-auto w-[min(1320px,calc(100%-80px))] tablet:w-[min(100%-56px,720px)] mobile:w-[calc(100%-40px)]";

export function PageLink({ page, className = "", children }) {
  return (
    <a
      href={`#/${page}`}
      className={className}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      {children}
    </a>
  );
}

const buttonVariants = {
  light: "bg-lime text-forest hover:bg-[#d7f79c]",
  dark: "relative z-[1] flex-none bg-forest text-[#eff5e8] hover:bg-[#214736]",
};

export function Button({ page, variant = "dark", className = "", children }) {
  return (
    <PageLink
      page={page}
      className={`inline-flex min-h-[47px] items-center justify-center gap-[25px] border border-transparent px-[18px] text-[13px] font-semibold transition-[transform,background-color,color] duration-[180ms] hover:-translate-y-0.5 motion-reduce:transition-none ${buttonVariants[variant]} ${className}`}
    >
      <span>{children}</span>
      <span className="text-base" aria-hidden="true">
        ↗
      </span>
    </PageLink>
  );
}

export function Kicker({ children }) {
  return (
    <p className="mb-[17px] flex items-center gap-[9px] text-xs font-semibold uppercase tracking-[1.4px] text-[#82988a]">
      {children}
    </p>
  );
}

export function Accent({ className = "text-lime tracking-[-2.6px]", children }) {
  return <span className={`font-serif font-normal italic ${className}`}>{children}</span>;
}

export function SectionTitle({ className = "max-w-[590px]", children }) {
  return (
    <h2
      className={`text-[clamp(33px,4vw,49px)] font-medium leading-[1.13] tracking-[-2.4px] text-ink mobile:text-[38px] mobile:tracking-[-1.8px] ${className}`}
    >
      {children}
    </h2>
  );
}

export function PageTitle({
  className = "max-w-[820px] text-[clamp(47px,6vw,75px)] mobile:text-[50px]",
  children,
}) {
  return (
    <h1
      className={`font-medium leading-[1.05] tracking-[-4px] text-[#17392c] mobile:tracking-[-2.7px] ${className}`}
    >
      {children}
    </h1>
  );
}

export function PageAccent({ children }) {
  return (
    <Accent className="text-sage tracking-[-2.6px] mobile:tracking-[-1.7px]">{children}</Accent>
  );
}

export function PageLede({ className = "max-w-[560px]", children }) {
  return (
    <p
      className={`mt-[21px] text-base leading-[1.9] text-[#718076] mobile:text-sm ${className}`}
    >
      {children}
    </p>
  );
}
