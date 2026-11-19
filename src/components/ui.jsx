// Shared building blocks. Repeated Tailwind class lists live here as components
// so pages stay readable.

export const wrap = "mx-auto w-[min(1180px,calc(100%-64px))] mobile:w-[calc(100%-32px)]";

export function PageLink({ page, className = "", children, ...rest }) {
  return (
    <a
      href={`#/${page}`}
      className={className}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      {...rest}
    >
      {children}
    </a>
  );
}

const pillSizes = {
  md: "h-11 px-6 text-[15px]",
  sm: "h-9 px-[18px] text-sm",
};

export function PillButton({ page, size = "md", className = "", children }) {
  return (
    <PageLink
      page={page}
      className={`inline-flex flex-none items-center justify-center rounded-full bg-leaf font-medium text-white transition-colors duration-200 hover:bg-leaf-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf motion-reduce:transition-none ${pillSizes[size]} ${className}`}
    >
      {children}
    </PageLink>
  );
}

export function TextLink({ page, className = "", children }) {
  return (
    <PageLink
      page={page}
      className={`group inline-flex items-center gap-1 text-[17px] text-leaf hover:underline ${className}`}
    >
      {children}
      <span aria-hidden="true" className="text-[1.15em] leading-none">
        ›
      </span>
    </PageLink>
  );
}

/** Small product-name line above a big headline, like "AirPods Max 2". */
export function Eyebrow({ className = "", children }) {
  return (
    <p
      className={`text-[clamp(19px,1.9vw,24px)] font-semibold tracking-[-0.01em] text-ink ${className}`}
    >
      {children}
    </p>
  );
}

export function Display({ className = "", children }) {
  return (
    <h1
      className={`font-semibold leading-[1.04] tracking-[-0.035em] text-ink ${className}`}
    >
      {children}
    </h1>
  );
}

export function Headline({ as: Tag = "h2", className = "", children }) {
  return (
    <Tag
      className={`text-[clamp(34px,4.6vw,56px)] font-semibold leading-[1.07] tracking-[-0.03em] text-ink ${className}`}
    >
      {children}
    </Tag>
  );
}

export function Lede({ className = "", children }) {
  return (
    <p
      className={`text-[clamp(17px,1.7vw,21px)] leading-[1.5] tracking-[-0.01em] text-graphite ${className}`}
    >
      {children}
    </p>
  );
}

/** Rounded light-gray panel that product photos sit on. */
export function Tile({ as: Tag = "div", tone = "light", className = "", children, ...rest }) {
  return (
    <Tag
      className={`relative overflow-hidden rounded-[28px] mobile:rounded-[22px] ${
        tone === "dark" ? "bg-forest text-white" : "bg-mist"
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Product photo with a white background. `mix-blend-multiply` lets the white
 * disappear into whatever tile it sits on.
 */
export function ProductImage({ src, alt, className = "", eager = false }) {
  return (
    <img
      src={src}
      alt={alt}
      draggable="false"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`select-none mix-blend-multiply ${className}`}
    />
  );
}
