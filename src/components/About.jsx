import { motion } from "framer-motion";
import SkillIcon from "./SkillIcon";
import { profileData } from "../data/portfolioData";

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 py-28 px-6 bg-gradient-to-b from-slate-950/90 via-slate-950/80 to-slate-950/95"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-teal-400 mb-6">
            About Me
          </h2>

          <div className="max-w-4xl space-y-4 text-gray-300 text-base leading-relaxed mb-10">
            {profileData.about.paragraphs.map((p, idx) => (
              <p key={idx}>
                {p.before}
                <span className="text-teal-400 font-medium">{p.highlight}</span>
                {p.after}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {profileData.about.details.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-gray-800 bg-slate-900/40 backdrop-blur-sm px-4 py-3.5"
              >
                <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-400 mb-1">
                  {item.label}
                </p>
                <p className="text-sm text-gray-200 font-medium">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10">
          {profileData.skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="group rounded-lg border border-gray-700/70 bg-slate-900/30 backdrop-blur-sm py-5 px-4 flex flex-col items-center justify-center gap-2.5 hover:border-teal-400 hover:shadow-[0_0_25px_rgba(45,212,191,0.35)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="transition-transform duration-300 group-hover:scale-110">
                <SkillIcon iconKey={skill.iconKey} />
              </div>
              <span className="text-sm font-medium text-gray-200 group-hover:text-teal-300 transition-colors text-center">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>

        {profileData.about.competencies?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="mb-12"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
              ML Competencies &amp; CS Fundamentals
            </p>
            <div className="flex flex-wrap gap-2">
              {profileData.about.competencies.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-full text-xs font-medium text-gray-300 border border-gray-700/80 bg-slate-900/50 hover:border-teal-400/50 hover:text-teal-300 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-teal-500 hover:bg-teal-400 text-gray-950 font-semibold text-sm shadow-[0_0_20px_rgba(45,212,191,0.3)] transition-all duration-200"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border border-gray-600 hover:border-teal-400 text-white hover:text-teal-300 font-medium text-sm transition-all duration-200"
          >
            Let&rsquo;s Work Together
          </a>
        </motion.div>
      </div>
    </section>
  );
}
