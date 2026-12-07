import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";
import { profileData } from "../data/portfolioData";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 py-28 px-6 bg-gradient-to-b from-slate-950/90 via-slate-950/80 to-slate-950/95"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-teal-400 mb-3">
            Experience &amp; Education
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl">
            Practical machine learning internship experience, academic milestones, and industry certifications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Experience Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="rounded-xl p-6 sm:p-7 bg-slate-900/40 backdrop-blur-sm border border-gray-700/70 hover:border-teal-400/70 hover:shadow-[0_0_25px_rgba(45,212,191,0.2)] transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-400/30 flex items-center justify-center text-teal-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold text-white">Experience</h3>
            </div>

            <div className="space-y-6">
              {profileData.experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="relative pl-5 border-l-2 border-teal-400/50 space-y-2.5"
                >
                  <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-teal-400 shadow-[0_0_10px_#2dd4bf]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-lg font-semibold text-white">
                      {exp.role}
                    </h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-300 bg-teal-400/10 border border-teal-400/30 rounded-full px-3 py-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-teal-400">
                    {exp.company}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                    <MapPin className="w-3.5 h-3.5 text-gray-500" />
                    {exp.location}
                  </p>

                  <ul className="pt-2 space-y-2 text-sm text-gray-300 leading-relaxed">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-xl p-6 sm:p-7 bg-slate-900/40 backdrop-blur-sm border border-gray-700/70 hover:border-teal-400/70 hover:shadow-[0_0_25px_rgba(45,212,191,0.2)] transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-400/30 flex items-center justify-center text-teal-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold text-white">Education</h3>
            </div>

            <div className="space-y-5">
              {profileData.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="relative pl-5 border-l-2 border-gray-700 hover:border-teal-400/60 transition-colors pb-1"
                >
                  <span className="absolute -left-[6px] top-1.5 w-2.5 h-2.5 rounded-full bg-teal-400" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-semibold text-white">
                      {edu.degree}
                    </h4>
                    <span className="text-xs font-semibold text-teal-300 bg-teal-400/10 border border-teal-400/30 rounded-full px-2.5 py-0.5">
                      {edu.score}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 mt-1">{edu.institution}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{edu.period}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Certifications & Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2.5 mb-5">
            <Award className="w-5 h-5 text-teal-400" />
            <h3 className="text-lg font-semibold text-white">
              Certifications &amp; Achievements
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {profileData.certifications.map((cert, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-gray-700/70 bg-slate-900/30 backdrop-blur-sm p-4 hover:border-teal-400 hover:shadow-[0_0_20px_rgba(45,212,191,0.25)] transition-all duration-300 flex flex-col justify-between gap-2"
              >
                <div>
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-teal-400 mb-1.5">
                    {cert.meta}
                  </span>
                  <h4 className="text-sm font-semibold text-white leading-snug">
                    {cert.title}
                  </h4>
                </div>
                <p className="text-xs text-gray-400">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
