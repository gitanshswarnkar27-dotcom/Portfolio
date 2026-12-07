import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { profileData } from "../data/portfolioData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="max-w-3xl mx-auto flex flex-col items-center"
      >
        <BrandLogo
          initial={profileData.brandInitial}
          className="w-24 h-24 md:w-28 md:h-28 mb-6 drop-shadow-[0_0_24px_rgba(45,212,191,0.3)]"
        />

        {profileData.availability && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-400/25 bg-slate-900/60 backdrop-blur-sm text-xs text-gray-300 mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span>{profileData.availability}</span>
          </div>
        )}

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Hi, I&rsquo;m <span className="text-teal-400">{profileData.name}</span>
        </h1>

        <h2 className="text-base sm:text-lg md:text-xl text-gray-300 font-normal mb-4">
          {profileData.role}
        </h2>

        <p className="text-sm sm:text-base text-gray-400 max-w-xl mb-8 leading-relaxed">
          {profileData.heroDescription}
        </p>

        <a
          href="#about"
          className="px-8 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-gray-950 font-semibold text-sm sm:text-base shadow-[0_0_25px_rgba(45,212,191,0.4)] hover:scale-105 transition-all duration-200"
        >
          About Me
        </a>

        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="mt-7 text-teal-400 hover:text-teal-300 transition-colors"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.a>
      </motion.div>
    </section>
  );
}
