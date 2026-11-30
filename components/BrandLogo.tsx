/** Lockup horizontal de Nexura Labs (símbolo + wordmark). Los SVG viven en public/brand (scripts/gen-brand-logos.py). */
const LOCKUP_RATIO = 308.86 / 64;

export default function BrandLogo({
  tone = "dark",
  height = 28,
  className = "",
}: {
  /** Fondo sobre el que se apoya: "dark" (navy) o "light". */
  tone?: "dark" | "light";
  height?: number;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brand/nexura-lockup-on-${tone}.svg`}
      alt="Nexura Labs"
      width={Math.round(height * LOCKUP_RATIO)}
      height={height}
      className={`block h-auto ${className}`}
      style={{ height, width: "auto" }}
    />
  );
}
