import { useId } from "react";

/**
 * Custom double-line gradient SVG monogram matching the electric-cyan deep-ocean aesthetic.
 */
export default function BrandLogo({ initial = "G", className = "w-10 h-10" }) {
  const gradId = useId();
  const upper = (initial || "G").trim().charAt(0).toUpperCase();

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`${upper} logo`}
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00eeff" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>

      {upper === "G" ? (
        <>
          <path
            d="M47 19.5C43.2 14.8 37.8 12 31.5 12C20.2 12 12 20.5 12 32C12 43.5 20.2 52 31.8 52C42.8 52 51 44.5 51 33.5V31H32.5"
            stroke={`url(#${gradId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M43 23.8C40.1 20.1 36.1 18 31.5 18C23.5 18 18 24 18 32C18 40 23.5 46 31.8 46C39 46 44.5 41.2 45 35.5"
            stroke={`url(#${gradId})`}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <rect
            x="10"
            y="10"
            width="44"
            height="44"
            rx="14"
            stroke={`url(#${gradId})`}
            strokeWidth="3"
          />
          <text
            x="32"
            y="41"
            textAnchor="middle"
            fill={`url(#${gradId})`}
            fontSize="28"
            fontWeight="700"
            fontFamily="Poppins, ui-sans-serif, system-ui, sans-serif"
          >
            {upper}
          </text>
        </>
      )}
    </svg>
  );
}
