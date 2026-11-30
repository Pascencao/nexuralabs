import Kicker from "@/components/Kicker";

/** Piezas comunes de las secciones de la home: una sola idea por sección, titular grande y corto. */

export const SECTION_X = "mx-auto max-w-site px-5 sm:px-8";
export const SECTION_Y = "py-20 sm:py-28";

export function SectionHead({
  kicker,
  title,
  tone = "light",
  id,
  className = "",
}: {
  kicker: string;
  title: string;
  tone?: "light" | "dark";
  /** id del h2, para `aria-labelledby` de la sección. */
  id: string;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Kicker tone={tone}>{kicker}</Kicker>
      <h2
        id={id}
        className={`mt-4 text-balance font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
          tone === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

/** Hexágono en línea (motivo de la marca), con un número o ícono adentro. */
export function HexBadge({
  children,
  tone = "light",
  size = 44,
}: {
  children?: React.ReactNode;
  tone?: "light" | "dark";
  size?: number;
}) {
  const stroke = tone === "dark" ? "#1FB2D6" : "#0B87A8";
  const text = tone === "dark" ? "text-white" : "text-ink";
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center font-heading text-sm font-extrabold ${text}`}
      style={{ width: size, height: size }}
    >
      <svg aria-hidden="true" viewBox="0 0 64 64" className="absolute inset-0 h-full w-full">
        <path
          d="M32 5L55.4 18.5V45.5L32 59L8.6 45.5V18.5Z"
          fill={tone === "dark" ? "#0F1B2D" : "#FFFFFF"}
          stroke={stroke}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

export const PRIMARY_BUTTON =
  "inline-flex items-center justify-center rounded-full bg-cyan px-7 py-3.5 text-sm font-semibold text-ink-dark transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink-dark";
