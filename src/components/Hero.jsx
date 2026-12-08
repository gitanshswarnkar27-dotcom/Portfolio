import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Mail, ChevronDown, Download } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { profileData } from "../data/portfolioData";

export default function Hero() {
  const roles = profileData.heroRoles;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <section
      id="home"
      className="relative z-10 min-h-screen flex items-center justify-center px-[6%] lg:px-[10%] pt-28 pb-12"
    >
      <div className="w-full max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-10">
        {/* Left Column: Intro + Role Cycler + Social Circles + Pill CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full lg:w-[54%] text-center lg:text-left"
        >
          {profileData.availability && (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0ef]/35 bg-white/[0.05] backdrop-blur-md text-xs text-white/85 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#0ef] shadow-[0_0_10px_#0ef]" />
              <span>{profileData.availability}</span>
            </div>
          )}

          <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-white/90 mb-1">
            Hii, It&rsquo;s Me
          </h3>

          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-tight mb-2">
            {profileData.name}
          </h1>

          <h3 className="text-xl sm:text-2xl lg:text-[30px] font-bold text-white/95 mb-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-2">
            <span>And I am a</span>
            <span className="inline-block min-w-[230px] text-[#0ef] [text-shadow:0_0_12px_rgba(0,238,255,0.35)]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h3>

          <p className="text-base sm:text-lg text-white/80 leading-relaxed lg:text-justify max-w-xl mx-auto lg:mx-0 mb-7">
            {profileData.heroDescription}
          </p>

          {/* Circular Social Buttons (.home-sci) */}
          <div className="flex items-center justify-center lg:justify-start gap-4 mb-8">
            <a
              href={profileData.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full border-2 border-[#0ef] flex items-center justify-center text-[#0ef] hover:bg-[#0ef] hover:text-[#1a1669] hover:shadow-[0_0_18px_#0ef] transition-all duration-300"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>

            <a
              href={profileData.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full border-2 border-[#0ef] flex items-center justify-center text-[#0ef] hover:bg-[#0ef] hover:text-[#1a1669] hover:shadow-[0_0_18px_#0ef] transition-all duration-300"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            <a
              href={profileData.social.leetcode}
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
              className="w-10 h-10 rounded-full border-2 border-[#0ef] flex items-center justify-center text-[#0ef] hover:bg-[#0ef] hover:text-[#1a1669] hover:shadow-[0_0_18px_#0ef] transition-all duration-300"
            >
              <Code2 className="w-5 h-5" />
            </a>

            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email"
              className="w-10 h-10 rounded-full border-2 border-[#0ef] flex items-center justify-center text-[#0ef] hover:bg-[#0ef] hover:text-[#1a1669] hover:shadow-[0_0_18px_#0ef] transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Pill CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <a href="#contact" className="ocean-btn">
              Hire Me
            </a>
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="ocean-btn"
            >
              Resume
              <Download className="w-4 h-4" />
            </a>
            <a href="#projects" className="ocean-btn-outline">
              View Projects
              <ChevronDown className="w-4 h-4 -rotate-90" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Glowing Emblem + Floating Glossy Tech Bubbles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="relative w-full max-w-[360px] sm:max-w-[430px] lg:max-w-[460px] h-[340px] sm:h-[420px] flex items-center justify-center"
        >
          {/* Ambient sonar rings */}
          <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-[#0ef]/25 shadow-[0_0_50px_rgba(0,238,255,0.16)]" />
          <div className="absolute w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-[#0ef]/35 bg-[#001f3f]/55 backdrop-blur-md" />

          {/* Central cutout emblem container with cyan bottom accent */}
          <div className="relative z-10 flex flex-col items-center justify-center px-8 py-7 rounded-3xl bg-white/[0.04] border border-[#0ef]/40 border-b-4 border-b-[#0ef] shadow-[0_0_40px_rgba(0,238,255,0.22)]">
            <BrandLogo
              initial={profileData.brandInitial}
              className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_0_24px_rgba(0,238,255,0.45)]"
            />
            <span className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0ef]">
              ML &amp; Data Science
            </span>
          </div>

          {/* 7 Floating Glossy Tech Bubbles */}
          {profileData.floatingBubbles.map((bubble) => (
            <div
              key={bubble.label}
              style={{
                top: bubble.top,
                left: bubble.left,
                animationDelay: bubble.delay,
              }}
              className="tech-bubble absolute z-20 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium text-white select-none"
            >
              {bubble.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
