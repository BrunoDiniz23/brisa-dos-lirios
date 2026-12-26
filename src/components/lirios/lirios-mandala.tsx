type MandalaBloomProps = {
  className?: string;
  reverse?: boolean;
};

/**
 * Mandala botânica delicada com pétalas de lírio e anéis geométricos finos.
 * Gira muito suavemente respeitando prefers-reduced-motion.
 */
export function MandalaBloom({ className = "size-64", reverse = false }: MandalaBloomProps) {
  const outerPetals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);
  const dots = Array.from({ length: 16 }, (_, i) => i * 22.5);

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${reverse ? "anim-mandala-reverse" : "anim-mandala-slow"} ${className}`}
    >
      {/* Anéis solares delicados */}
      <circle
        cx="120"
        cy="120"
        r="106"
        stroke="var(--rose)"
        strokeOpacity="0.28"
        strokeWidth="0.9"
        strokeDasharray="3 6"
      />
      <circle
        cx="120"
        cy="120"
        r="92"
        stroke="var(--peach)"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />

      {/* Pétalas externas (12 lírios estilizados) */}
      {outerPetals.map((angle) => (
        <g key={`o-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 26C132 48 134 72 120 94C106 72 108 48 120 26Z"
            fill="var(--rose-soft)"
            fillOpacity="0.45"
            stroke="var(--rose)"
            strokeOpacity="0.45"
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
          <circle cx="120" cy="40" r="1.8" fill="var(--champagne)" fillOpacity="0.7" />
        </g>
      ))}

      {/* Pontos ornamentais intermediários */}
      {dots.map((angle) => (
        <circle
          key={`d-${angle}`}
          cx="120"
          cy="18"
          r="1.6"
          fill="var(--rose)"
          fillOpacity="0.38"
          transform={`rotate(${angle} 120 120)`}
        />
      ))}

      {/* Pétalas internas (8 pétalas de lótus/lírio) */}
      {innerPetals.map((angle) => (
        <g key={`i-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 58C130 76 130 96 120 112C110 96 110 76 120 58Z"
            fill="var(--card)"
            fillOpacity="0.6"
            stroke="var(--sage)"
            strokeOpacity="0.52"
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Miolo floral */}
      <circle
        cx="120"
        cy="120"
        r="20"
        fill="var(--peach-soft)"
        fillOpacity="0.6"
        stroke="var(--champagne)"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <circle
        cx="120"
        cy="120"
        r="8"
        fill="var(--card)"
        stroke="var(--rose)"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <circle cx="120" cy="120" r="2.6" fill="var(--rose)" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Divisor minimalista e fofo entre seções: duas linhas finas com mini mandala floral central.
 */
export function MandalaDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex max-w-[1200px] items-center justify-center gap-4 px-6 ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-rose/28 to-rose/40" />
      <svg viewBox="0 0 64 28" fill="none" className="h-7 w-16 shrink-0 text-rose/75">
        <path
          d="M18 14C13 10.5 8 11 4 14C8 17 13 17.5 18 14Z"
          fill="var(--sage-soft)"
          stroke="var(--sage)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M46 14C51 10.5 56 11 60 14C56 17 51 17.5 46 14Z"
          fill="var(--sage-soft)"
          stroke="var(--sage)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <g className="anim-lily-sway" style={{ transformOrigin: "32px 14px" }}>
          <path
            d="M32 3C36 8.5 36.5 12.5 32 18C27.5 12.5 28 8.5 32 3Z"
            fill="var(--card)"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M32 18C26.5 16.5 22.5 13 20.5 8.5C25.8 9.2 29.4 12.6 32 18Z"
            fill="var(--rose-soft)"
            stroke="currentColor"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <path
            d="M32 18C37.5 16.5 41.5 13 43.5 8.5C38.2 9.2 34.6 12.6 32 18Z"
            fill="var(--rose-soft)"
            stroke="currentColor"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="14" r="1.4" fill="var(--champagne)" />
        </g>
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-rose/28 to-rose/40" />
    </div>
  );
}

/**
 * Fundo atmosférico fixo com mandalas sutis e pétalas flutuantes bem leves.
 */
export function SunsetFloraBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Grande mandala solar no canto superior direito */}
      <MandalaBloom className="absolute -top-28 -right-24 size-[340px] opacity-35 sm:-top-32 sm:-right-28 sm:size-[480px]" />

      {/* Mandala lunar/botânica suave na lateral esquerda */}
      <MandalaBloom
        reverse
        className="absolute top-[42%] -left-32 size-[280px] opacity-25 sm:-left-36 sm:size-[420px]"
      />

      {/* Mandala pequena suave perto do rodapé */}
      <MandalaBloom className="absolute -bottom-24 right-[14%] size-[240px] opacity-25 sm:size-[300px]" />

      {/* Pétalas delicadas flutuando devagar */}
      <svg
        viewBox="0 0 28 28"
        fill="none"
        className="anim-petal-drift absolute top-[22%] left-[8%] size-6 text-rose/40"
      >
        <path
          d="M14 3C19 9 20 17 14 25C8 17 9 9 14 3Z"
          fill="var(--rose-soft)"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <svg
        viewBox="0 0 28 28"
        fill="none"
        className="anim-petal-drift-delayed absolute top-[62%] right-[9%] size-5 text-peach/55"
      >
        <path
          d="M14 4C20 10 21 18 14 24C7 18 8 10 14 4Z"
          fill="var(--peach-soft)"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <svg
        viewBox="0 0 28 28"
        fill="none"
        className="anim-petal-drift absolute top-[78%] left-[22%] size-5 text-sage/45"
      >
        <path
          d="M14 5C18 10 18 18 14 23C10 18 10 10 14 5Z"
          fill="var(--sage-soft)"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
