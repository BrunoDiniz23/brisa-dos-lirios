export function LilyBlossomMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Halo suave de mandala atrás do lírio */}
      <circle
        cx="24"
        cy="23"
        r="19"
        stroke="var(--peach)"
        strokeOpacity="0.4"
        strokeWidth="0.85"
        strokeDasharray="2 3.5"
      />
      {/* Pétala externa esquerda */}
      <path
        d="M24 34C15.5 31 8.5 24 5.5 15.2C13.8 16.4 19.6 22.4 24 34Z"
        fill="var(--rose-soft)"
        fillOpacity="0.85"
        stroke="var(--rose)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Pétala externa direita */}
      <path
        d="M24 34C32.5 31 39.5 24 42.5 15.2C34.2 16.4 28.4 22.4 24 34Z"
        fill="var(--rose-soft)"
        fillOpacity="0.85"
        stroke="var(--rose)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Pétala interna esquerda */}
      <path
        d="M24 33C17.6 26.8 14.4 19.6 14 11.5C20.2 15.2 22.8 22.6 24 33Z"
        fill="var(--card)"
        stroke="var(--rose)"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Pétala interna direita */}
      <path
        d="M24 33C30.4 26.8 33.6 19.6 34 11.5C27.8 15.2 25.2 22.6 24 33Z"
        fill="var(--card)"
        stroke="var(--rose)"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Pétala central */}
      <path
        d="M24 4.5C28.8 13.8 29.8 23.4 24 34.5C18.2 23.4 19.2 13.8 24 4.5Z"
        fill="var(--peach-soft)"
        stroke="var(--rose)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Estames dourados delicados */}
      <path
        d="M24 27L20.6 18.6"
        stroke="var(--champagne)"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M24 27L27.4 18.6"
        stroke="var(--champagne)"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <circle cx="20.6" cy="18" r="1.25" fill="var(--champagne)" />
      <circle cx="27.4" cy="18" r="1.25" fill="var(--champagne)" />
      {/* Caule e folhinhas */}
      <path
        d="M24 34.5C24 38.2 23.8 41.2 23.2 44"
        stroke="var(--sage)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M23.7 39.2C20.4 39.4 17.5 38.1 15.6 36.2C18.4 36 21.5 37.2 23.7 39.2Z"
        fill="var(--sage-soft)"
        stroke="var(--sage)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M23.9 38.8C27.2 38.9 30.1 37.5 32 35.6C29.2 35.4 26.1 36.8 23.9 38.8Z"
        fill="var(--sage-soft)"
        stroke="var(--sage)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type LiriosLogoProps = {
  size?: "sm" | "md" | "hero";
  animated?: boolean;
};

export function LiriosLogo({ size = "md", animated = false }: LiriosLogoProps) {
  if (size === "hero") {
    return (
      <div className="inline-flex max-w-full flex-col items-start gap-1.5">
        <div className="inline-flex items-center gap-2.5 sm:gap-3.5">
          <LilyBlossomMark
            className={`size-12 shrink-0 sm:size-16 ${animated ? "anim-lily-sway" : ""}`}
          />
          <span className="font-script text-[clamp(2.45rem,5.2vw,4.35rem)] leading-[0.98] text-foreground">
            Brisa dos Lírios
          </span>
        </div>
        <svg
          viewBox="0 0 360 16"
          fill="none"
          aria-hidden="true"
          className="h-4 w-full max-w-[340px] text-rose/65"
        >
          <path
            d="M4 9C92 2.5 224 2.5 356 8"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="180" cy="4.5" r="2.2" fill="var(--champagne)" fillOpacity="0.85" />
          <circle cx="164" cy="5.5" r="1.3" fill="var(--rose)" fillOpacity="0.65" />
          <circle cx="196" cy="5.5" r="1.3" fill="var(--rose)" fillOpacity="0.65" />
        </svg>
      </div>
    );
  }

  const iconClass = size === "sm" ? "size-7 sm:size-8" : "size-9";
  const textClass =
    size === "sm"
      ? "font-script text-[1.45rem] leading-none sm:text-[1.75rem]"
      : "font-script text-[2.1rem] leading-none";

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-foreground sm:gap-2">
      <LilyBlossomMark className={`${iconClass} shrink-0 ${animated ? "anim-lily-sway" : ""}`} />
      <span className={textClass}>Brisa dos Lírios</span>
    </span>
  );
}
