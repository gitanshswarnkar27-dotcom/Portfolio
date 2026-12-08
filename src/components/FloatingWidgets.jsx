import { useEffect, useState } from "react";
import { Mail, ArrowUp } from "lucide-react";

export default function FloatingWidgets() {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 360);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Diver-inspired Back-to-Top Floating Button */}
      {showBackTop && (
        <a
          href="#home"
          aria-label="Dive back to top"
          title="Back to top"
          style={{ animation: "diverFloat 3s ease-in-out infinite" }}
          className="fixed bottom-24 right-5 z-40 group flex flex-col items-center gap-1 focus:outline-none"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#88ccff] opacity-80" />
          <span className="w-2 h-2 rounded-full bg-[#0ef] opacity-70 -translate-x-1.5" />
          <span className="w-12 h-12 rounded-full bg-[#001f3f]/90 border-2 border-[#0ef] text-[#0ef] flex items-center justify-center shadow-[0_0_20px_rgba(0,238,255,0.45)] group-hover:bg-[#0ef] group-hover:text-[#000814] transition-colors">
            <ArrowUp className="w-5 h-5" />
          </span>
        </a>
      )}

      {/* White Circular Contact FAB (.contact-btn) */}
      <a
        href="#contact"
        aria-label="Jump to Contact"
        title="Contact Me"
        className="fixed bottom-5 right-5 z-40 w-[50px] h-[50px] rounded-full bg-white/90 text-[#000814] flex items-center justify-center shadow-[0_4px_18px_rgba(0,238,255,0.35)] hover:bg-[#0ef] hover:scale-105 transition-all duration-200"
      >
        <Mail className="w-5 h-5" />
      </a>
    </>
  );
}
