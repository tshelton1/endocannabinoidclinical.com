import Link from "next/link";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function Logo({ className = "", showWordmark = true }: LogoProps) {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="0.5"
          y="0.5"
          width="35"
          height="35"
          rx="6"
          fill="rgba(201,180,140,0.12)"
          stroke="#C9B48C"
          strokeWidth="1"
        />
        <text
          x="18"
          y="25"
          textAnchor="middle"
          fill="#C9B48C"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="20"
          fontWeight="400"
        >
          e
        </text>
      </svg>
      {showWordmark && (
        <span
          className="font-serif text-lg tracking-wide text-text-primary sm:text-xl"
          style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
        >
          Endocannabinoid Clinical
        </span>
      )}
    </Link>
  );
}
