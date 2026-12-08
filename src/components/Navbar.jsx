import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profileData } from "../data/portfolioData";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "profiles", label: "Profiles" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-3 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="w-full max-w-6xl bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl lg:rounded-[15px] px-6 py-3.5 flex items-center justify-between gap-6 shadow-[0_8px_32px_rgba(0,8,20,0.45)]">
        <a
          href="#home"
          className="text-xl sm:text-2xl font-semibold text-white tracking-tight hover:text-[#0ef] transition-colors shrink-0"
        >
          &lt;{profileData.brandHandle}/&gt;
        </a>

        <ul className="hidden lg:flex items-center gap-7 text-[15px] font-medium">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative py-1 transition-all duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full ${
                    isActive
                      ? "text-[#0ef] font-semibold [text-shadow:0_0_8px_#0ef] after:w-full after:bg-[#0ef]"
                      : "text-white hover:text-[#0ef] hover:[text-shadow:0_0_6px_#0ef] after:w-0"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg text-white hover:text-[#0ef] hover:bg-white/10 transition-colors cursor-pointer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile slide-in ocean drawer */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 top-[76px] z-40 flex justify-end bg-[#000814]/60 backdrop-blur-sm">
          <div className="w-[72%] max-w-xs h-full bg-[#001f3f]/95 backdrop-blur-xl border-l border-[#0ef]/40 p-7 flex flex-col gap-4 shadow-[-10px_0_30px_rgba(0,0,0,0.6)]">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`py-2 text-base font-medium border-b border-white/10 transition-colors ${
                    isActive
                      ? "text-[#0ef] font-semibold [text-shadow:0_0_8px_#0ef]"
                      : "text-white/85 hover:text-[#0ef]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
