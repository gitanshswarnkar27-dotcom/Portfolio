import { motion } from "framer-motion";
import { MapPin, Terminal } from "lucide-react";
import { profileData } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-20 px-[6%] lg:px-[10%]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="ocean-subtitle mb-3">Experience</h2>
          <p className="text-center text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            Hands-on machine learning internship experience building and deploying data-driven products.
          </p>
        </motion.div>

        <div
          className={`grid gap-7 ${
            profileData.experience.length === 1
              ? "grid-cols-1 max-w-3xl mx-auto"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {profileData.experience.map((exp, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-[15px] p-6 sm:p-7 bg-white/[0.03] border border-[#0ef] backdrop-blur-sm hover:-translate-y-1.5 hover:shadow-[0_0_26px_rgba(0,238,255,0.2)] transition-all duration-300"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <h3 className="text-xl font-bold text-[#0ef]">{exp.company}</h3>
                <span className="text-[13px] italic text-white/60">{exp.period}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="inline-flex items-center gap-2 text-base font-semibold text-white">
                  <Terminal className="w-4 h-4 text-[#0ef]" />
                  <span>{exp.role}</span>
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-white/60">
                  <MapPin className="w-3.5 h-3.5 text-[#0ef]" />
                  {exp.location}
                </span>
              </div>

              <ul className="space-y-2.5 text-[15px] text-white/65 leading-relaxed mb-4">
                {exp.highlights.map((item, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2.5">
                    <span className="text-[#0ef] font-bold leading-6">&bull;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {exp.skillsSummary && (
                <p className="text-sm text-white/85 pt-3 border-t border-white/10">
                  <span className="font-bold text-white">Skills: </span>
                  <span className="text-white/75">{exp.skillsSummary}</span>
                </p>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
