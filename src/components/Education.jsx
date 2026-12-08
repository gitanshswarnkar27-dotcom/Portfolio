import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { profileData } from "../data/portfolioData";

function YearProgressCircle({ currentYear, totalYears, yearOrdinal, status }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(currentYear / totalYears, 0), 1);
  const targetOffset = circumference * (1 - progress);

  return (
    <div className="mt-4 rounded-xl border border-[#0ef]/40 bg-[#000814]/55 px-3.5 py-3 flex items-center gap-3.5 shadow-[inset_0_0_16px_rgba(0,238,255,0.08)]">
      <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
        <svg
          viewBox="0 0 72 72"
          className="w-16 h-16 -rotate-90 drop-shadow-[0_0_8px_rgba(0,238,255,0.5)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="eduYearRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00eeff" />
              <stop offset="100%" stopColor="#00ffd5" />
            </linearGradient>
          </defs>
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            stroke="rgba(0, 238, 255, 0.16)"
            strokeWidth="5.5"
          />
          <motion.circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            stroke="url(#eduYearRingGrad)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: targetOffset }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
          <span className="text-sm font-bold text-white">{yearOrdinal}</span>
          <span className="text-[9px] font-semibold uppercase tracking-wider text-[#0ef] mt-0.5">
            Year
          </span>
        </div>
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ffd5] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0ef]" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#00ffd5]">
            {status || "Currently Running"}
          </span>
        </div>
        <p className="text-sm font-semibold text-white leading-tight">
          {yearOrdinal} Year Running
        </p>
        <p className="text-xs text-white/65 mt-0.5">
          Year {currentYear} of {totalYears} · Pursuing
        </p>
      </div>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative z-10 py-20 px-[6%] lg:px-[10%]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="ocean-subtitle mb-3">Education</h2>
          <p className="text-center text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            Academic foundation in Computer Science Engineering and consistent scholastic performance.
          </p>
        </motion.div>

        {/* Centered 3-card flex-wrap matching Vaibhav's .education-list */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {profileData.education.map((edu, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="w-full sm:w-[340px] lg:max-w-[360px] rounded-xl bg-white/[0.05] border border-[#0ef] backdrop-blur-md p-6 hover:-translate-y-1.5 hover:shadow-[0_0_24px_rgba(0,238,255,0.22)] transition-all duration-300 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <GraduationCap className="w-6 h-6 text-[#0ef]" />
                  <span className="text-xs font-semibold text-[#0ef] border border-[#0ef]/50 rounded-full px-3 py-0.5 bg-[#0ef]/10">
                    {edu.score}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-[#0ef] leading-snug mb-2">
                  {edu.degree}
                </h4>
                <p className="text-base text-white/95 leading-snug">
                  {edu.institution}
                </p>

                {edu.currentYear && edu.totalYears && (
                  <YearProgressCircle
                    currentYear={edu.currentYear}
                    totalYears={edu.totalYears}
                    yearOrdinal={edu.yearOrdinal}
                    status={edu.status}
                  />
                )}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10">
                <span className="text-sm text-[#ccc] italic">{edu.period}</span>
                <span
                  className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                    edu.currentYear
                      ? "text-[#00ffd5] border-[#0ef]/45 bg-[#0ef]/10"
                      : "text-white/60 border-white/15 bg-white/[0.03]"
                  }`}
                >
                  {edu.currentYear ? "Pursuing" : "Completed"}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Certifications & Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center gap-2.5 mb-8">
            <Award className="w-6 h-6 text-[#0ef]" />
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Certifications &amp; <span className="text-[#0ef]">Achievements</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {profileData.certifications.map((cert, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#0ef]/70 bg-white/[0.03] backdrop-blur-md p-5 hover:border-[#0ef] hover:shadow-[0_0_22px_rgba(0,238,255,0.22)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-2.5"
              >
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-[#0ef] mb-1.5">
                    {cert.meta}
                  </span>
                  <h4 className="text-[15px] font-semibold text-white leading-snug">
                    {cert.title}
                  </h4>
                </div>
                <p className="text-xs text-white/60 italic">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
