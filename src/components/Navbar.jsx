import { useState } from "react";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { profileData } from "../data/portfolioData";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "profiles", label: "Profiles" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900/70 backdrop-blur-md border-b border-gray-800/80">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 group focus:outline-none"
          aria-label="Back to top"
        >
          <BrandLogo
            initial={profileData.brandInitial}
            className="w-10 h-10 transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 transition-colors duration-200 ${
                  isActive
                    ? "text-teal-400 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-teal-400 after:rounded-full"
                    : "text-gray-200 hover:text-teal-400"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-gray-300 hover:text-teal-400 hover:bg-slate-800/70 transition-colors"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex flex-col gap-3">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className={`py-2 text-sm font-medium transition-colors ${
                  isActive ? "text-teal-400" : "text-gray-300 hover:text-teal-400"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
}
