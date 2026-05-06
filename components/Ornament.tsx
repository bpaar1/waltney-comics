type OrnamentVariant = "small" | "large" | "ad";

interface OrnamentProps {
  variant?: OrnamentVariant;
  className?: string;
}

/**
 * Maltese-cross-style 4-pointed star, period printer's mark.
 */
function Cross({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="inline-block align-middle"
      style={{ verticalAlign: "middle" }}
    >
      <path
        d="M12 1.5 L13.4 9 Q 13.6 10.4 15 10.6 L22.5 12 L15 13.4 Q 13.6 13.6 13.4 15 L12 22.5 L10.6 15 Q 10.4 13.6 9 13.4 L1.5 12 L9 10.6 Q 10.4 10.4 10.6 9 Z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}

/**
 * Four-petal printer's flower (fleuron).
 */
function Floret({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="inline-block align-middle"
      style={{ verticalAlign: "middle" }}
    >
      <g fill="currentColor">
        <path d="M12 2 Q 14.5 6 12 11 Q 9.5 6 12 2 Z" />
        <path d="M22 12 Q 18 14.5 13 12 Q 18 9.5 22 12 Z" />
        <path d="M12 22 Q 9.5 18 12 13 Q 14.5 18 12 22 Z" />
        <path d="M2 12 Q 6 9.5 11 12 Q 6 14.5 2 12 Z" />
        <circle cx="12" cy="12" r="1.6" />
      </g>
    </svg>
  );
}

/**
 * Aldine-leaf style ornament — a teardrop with a stem flourish.
 */
function Aldine({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 24"
      aria-hidden="true"
      className="inline-block align-middle"
      style={{ verticalAlign: "middle" }}
    >
      <g fill="currentColor">
        <path d="M16 4 Q 22 6 23 12 Q 22 18 16 20 Q 10 18 9 12 Q 10 6 16 4 Z" />
        <path
          d="M16 4 Q 12 1 7 3 Q 4 5 3 9"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M16 20 Q 20 23 25 21 Q 28 19 29 15"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="16" cy="12" r="1.6" fill="#fff8e8" />
      </g>
    </svg>
  );
}

export function Ornament({ variant = "small", className = "" }: OrnamentProps) {
  if (variant === "large") {
    return (
      <span
        className={`inline-flex items-center gap-5 text-ink ${className}`}
        aria-hidden="true"
      >
        <Cross size={16} />
        <Floret size={16} />
        <Aldine size={22} />
        <Floret size={16} />
        <Cross size={16} />
      </span>
    );
  }
  if (variant === "ad") {
    return (
      <span
        className={`inline-flex items-center gap-3 text-ink ${className}`}
        aria-hidden="true"
      >
        <Cross size={12} />
        <Floret size={12} />
        <Cross size={12} />
      </span>
    );
  }
  // small
  return (
    <span
      className={`inline-flex items-center gap-4 text-ink ${className}`}
      aria-hidden="true"
    >
      <Cross size={14} />
      <Floret size={14} />
      <Cross size={14} />
    </span>
  );
}

/**
 * Ornament centered on a double rule (used for masthead and section dividers).
 */
export function OrnamentRule({
  variant = "small",
  className = "",
  background = "var(--paper)",
}: OrnamentProps & { background?: string }) {
  return (
    <div className={`relative my-2 ${className}`} style={{ height: 18 }}>
      <span
        className="absolute left-0 right-0"
        style={{ top: 6, borderTop: "1px solid var(--ink)" }}
      />
      <span
        className="absolute left-0 right-0"
        style={{ top: 11, borderTop: "1px solid var(--ink)" }}
      />
      <span
        className="absolute left-1/2 top-1/2"
        style={{
          transform: "translate(-50%, -50%)",
          background,
          padding: "0 14px",
          color: "var(--ink)",
          lineHeight: 1,
        }}
      >
        <Ornament variant={variant} />
      </span>
    </div>
  );
}

export { Cross, Floret, Aldine };
