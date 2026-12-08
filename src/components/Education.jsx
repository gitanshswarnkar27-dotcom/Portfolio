import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { profileData } from "../data/portfolioData";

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
              className="w-full sm:w-[340px] lg:max-w-[360px] rounded-xl bg-white/[0.05] border border-[#0ef] backdrop-blur-md p-6 hover:-translate-y-1.5 hover:shadow-[0_0_24px_rgba(0,238,255,0.22)] transition-all duration-300 flex flex-col justify-between gap-3"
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
              </div>
              <span className="text-sm text-[#ccc] italic">{edu.period}</span>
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
