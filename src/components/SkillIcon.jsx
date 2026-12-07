/**
 * Crisp inline SVG icons for each skill so cards render reliably without external dependencies.
 */
export default function SkillIcon({ iconKey }) {
  switch (iconKey) {
    case "python":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
          <path
            d="M23.8 6C15.8 6 16.3 9.5 16.3 9.5V13.2H24V14.4H13.3C13.3 14.4 8 13.8 8 21.8C8 29.8 12.6 29.5 12.6 29.5H15.4V25.5C15.4 25.5 15.2 20.9 20 20.9H27.7C27.7 20.9 32 21 32 16.7V10.1C32 10.1 32.7 6 23.8 6ZM19.5 8.8C20.3 8.8 21 9.5 21 10.3C21 11.1 20.3 11.8 19.5 11.8C18.7 11.8 18 11.1 18 10.3C18 9.5 18.7 8.8 19.5 8.8Z"
            fill="#3776AB"
          />
          <path
            d="M24.2 42C32.2 42 31.7 38.5 31.7 38.5V34.8H24V33.6H34.7C34.7 33.6 40 34.2 40 26.2C40 18.2 35.4 18.5 35.4 18.5H32.6V22.5C32.6 22.5 32.8 27.1 28 27.1H20.3C20.3 27.1 16 27 16 31.3V37.9C16 37.9 15.3 42 24.2 42ZM28.5 39.2C27.7 39.2 27 38.5 27 37.7C27 36.9 27.7 36.2 28.5 36.2C29.3 36.2 30 36.9 30 37.7C30 38.5 29.3 39.2 28.5 39.2Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "cpp":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
          <polygon points="24,4 42,14 42,34 24,44 6,34 6,14" fill="#00599C" />
          <polygon points="24,4 42,14 24,24 6,14" fill="#659AD2" opacity="0.45" />
          <text x="24" y="29" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">
            C++
          </text>
        </svg>
      );
    case "c":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
          <polygon points="24,4 42,14 42,34 24,44 6,34 6,14" fill="#283593" />
          <polygon points="24,4 42,14 24,24 6,14" fill="#5C6BC0" opacity="0.45" />
          <text x="24" y="30" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">
            C
          </text>
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="4" fill="#F7DF1E" />
          <text x="30" y="36" textAnchor="middle" fill="#111827" fontSize="17" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">
            JS
          </text>
        </svg>
      );
    case "sklearn":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <circle cx="21" cy="25" r="12" fill="#F89939" fillOpacity="0.88" />
          <circle cx="32" cy="19" r="9" fill="#3499CD" fillOpacity="0.9" />
          <text x="23" y="29" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">
            sk
          </text>
        </svg>
      );
    case "tensorflow":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
          <path d="M24 6L8 15.2V22.5L19 16.2V41L24 43.8V6Z" fill="#FF6F00" />
          <path d="M24 6L40 15.2V22.5L29 16.2V24L35 20.6V27L29 30.4V41L24 43.8V6Z" fill="#FFA000" />
        </svg>
      );
    case "pandas":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
          <rect x="13" y="8" width="4.5" height="13" rx="1.5" fill="#38BDF8" />
          <rect x="13" y="26" width="4.5" height="14" rx="1.5" fill="#38BDF8" />
          <rect x="13" y="21.5" width="4.5" height="4" rx="1" fill="#F59E0B" />
          <rect x="22" y="12" width="4.5" height="28" rx="1.5" fill="#E2E8F0" />
          <rect x="30.5" y="8" width="4.5" height="14" rx="1.5" fill="#38BDF8" />
          <rect x="30.5" y="27" width="4.5" height="13" rx="1.5" fill="#38BDF8" />
          <rect x="30.5" y="22.5" width="4.5" height="4" rx="1" fill="#EC4899" />
        </svg>
      );
    case "numpy":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <polygon points="24,6 40,14 40,34 24,42 8,34 8,14" fill="#4D77CF" fillOpacity="0.25" stroke="#4DABCF" strokeWidth="2.2" />
          <path d="M24 6V24M24 24L40 14M24 24L8 14M24 24V42" stroke="#4DABCF" strokeWidth="2" />
          <text x="24" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">
            N
          </text>
        </svg>
      );
    case "matplotlib":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="16" stroke="#64748B" strokeWidth="2" fill="#0F172A" />
          <path d="M24 24L24 10A14 14 0 0 1 36 17Z" fill="#38BDF8" fillOpacity="0.85" />
          <path d="M24 24L37 28A14 14 0 0 1 20 37Z" fill="#2DD4BF" fillOpacity="0.85" />
          <path d="M24 24L12 20A14 14 0 0 1 21 11Z" fill="#F59E0B" fillOpacity="0.85" />
          <circle cx="24" cy="24" r="3" fill="#F8FAFC" />
        </svg>
      );
    case "seaborn":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="16" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <path d="M10 29C15 19 20 20 24 26C28 32 33 21 38 17" stroke="#2DD4BF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M10 33C16 26 21 25 26 30C31 34 35 28 38 24" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "streamlit":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
          <path d="M24 10L40 20L24 37L8 20L24 10Z" fill="#FF4B4B" />
          <path d="M24 10L40 20L24 25L8 20L24 10Z" fill="#FF7B7B" />
          <circle cx="24" cy="21" r="4" fill="#FFFFFF" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <ellipse cx="24" cy="12" rx="14" ry="5" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="2.2" />
          <path d="M10 12V24C10 26.8 16.3 29 24 29C31.7 29 38 26.8 38 24V12" stroke="#38BDF8" strokeWidth="2.2" />
          <path d="M10 24V36C10 38.8 16.3 41 24 41C31.7 41 38 38.8 38 36V24" stroke="#2DD4BF" strokeWidth="2.2" />
        </svg>
      );
    case "jupyter":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <ellipse cx="24" cy="24" rx="16" ry="7" stroke="#F37626" strokeWidth="2.4" transform="rotate(-18 24 24)" />
          <ellipse cx="24" cy="24" rx="16" ry="7" stroke="#F37626" strokeWidth="2.4" transform="rotate(18 24 24)" />
          <circle cx="35" cy="11" r="3" fill="#94A3B8" />
          <circle cx="13" cy="36" r="2.5" fill="#94A3B8" />
          <circle cx="36" cy="36" r="2.5" fill="#64748B" />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
          <path d="M34 6L18 21L11 16L7 19L14 24L7 29L11 32L18 27L34 42L41 38.5V9.5L34 6ZM34 15V33L23 24L34 15Z" fill="#007ACC" />
        </svg>
      );
    case "dsa":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
          <circle cx="24" cy="10" r="4" fill="#2DD4BF" />
          <circle cx="12" cy="25" r="4" fill="#38BDF8" />
          <circle cx="36" cy="25" r="4" fill="#38BDF8" />
          <circle cx="8" cy="38" r="3.5" fill="#A78BFA" />
          <circle cx="20" cy="38" r="3.5" fill="#A78BFA" />
          <circle cx="36" cy="38" r="3.5" fill="#A78BFA" />
          <path d="M21 13L14 22M27 13L34 22M11 28L8.5 35M14 28L19 35M36 29V35" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "git":
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 7C14.6 7 7 14.6 7 24C7 31.5 11.9 37.9 18.6 40.1C19.5 40.3 19.8 39.7 19.8 39.3C19.8 38.9 19.8 37.6 19.8 36.2C15.1 37.2 14.1 34.2 14.1 34.2C13.3 32.3 12.2 31.8 12.2 31.8C10.7 30.8 12.3 30.8 12.3 30.8C14 30.9 14.9 32.5 14.9 32.5C16.4 35.1 18.9 34.4 19.9 33.9C20 32.8 20.5 32 21 31.6C17.2 31.2 13.2 29.7 13.2 23.2C13.2 21.3 13.9 19.8 15 18.6C14.8 18.2 14.2 16.4 15.2 14C15.2 14 16.7 13.5 19.9 15.7C21.3 15.3 22.7 15.1 24.1 15.1C25.5 15.1 26.9 15.3 28.3 15.7C31.5 13.5 33 14 33 14C34 16.4 33.4 18.2 33.2 18.6C34.3 19.8 35 21.3 35 23.2C35 29.7 31 31.1 27.2 31.6C27.8 32.1 28.4 33.2 28.4 34.8C28.4 37.1 28.4 38.9 28.4 39.3C28.4 39.7 28.7 40.3 29.6 40.1C36.3 37.9 41 31.5 41 24C41 14.6 33.4 7 24 7Z"
            fill="#F8FAFC"
          />
        </svg>
      );
  }
}
