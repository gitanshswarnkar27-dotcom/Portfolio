import { useEffect, useState } from "react";
import { Anchor } from "lucide-react";

export default function SplashPreloader() {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 550);
    const hideTimer = setTimeout(() => setHidden(true), 1100);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] bg-[#020b14] flex flex-col items-center justify-center transition-all duration-500 ${
        fading ? "opacity-0 invisible pointer-events-none" : "opacity-100 visible"
      }`}
    >
      <div className="relative flex items-center justify-center w-64 h-64">
        <span
          className="absolute inset-0 rounded-full border-2 border-[#0ef]/30"
          style={{ animation: "sonarRing 1.6s ease-out infinite" }}
        />
        <span
          className="absolute inset-8 rounded-full border border-[#0ef]/40"
          style={{ animation: "sonarRing 1.6s ease-out 0.45s infinite" }}
        />
        <div
          className="w-28 h-28 rounded-full bg-[#001f3f]/70 border border-[#0ef]/60 flex items-center justify-center shadow-[0_0_32px_rgba(0,238,255,0.28)]"
          style={{ animation: "loaderFloat 2.4s ease-in-out infinite" }}
        >
          <Anchor className="w-12 h-12 text-[#0ef]" />
        </div>
      </div>

      <p className="mt-2 font-mono text-sm tracking-[0.25em] uppercase text-[#9de8ff]">
        Diving In...
      </p>
    </div>
  );
}
