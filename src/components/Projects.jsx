import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profileData } from "../data/portfolioData";

export default function Projects() {
  return (
    <section
      id="projects"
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
            Projects
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-2xl">
            End-to-end machine learning, NLP, and data analytics applications built to solve real-world problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {profileData.projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group rounded-xl p-6 sm:p-7 bg-slate-900/40 backdrop-blur-sm border border-gray-700/70 hover:border-teal-400 hover:shadow-[0_0_30px_rgba(45,212,191,0.3)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-semibold tracking-widest uppercase text-teal-400/90">
                  {project.category}
                </span>
                <div className="flex items-center gap-2">
                  {project.badge && (
                    <span className="text-[11px] font-medium text-teal-300 bg-teal-400/10 border border-teal-400/30 rounded-full px-2.5 py-0.5">
                      {project.badge}
                    </span>
                  )}
                  <span className="text-xs font-mono text-gray-500">
                    {project.number}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2.5 group-hover:text-teal-300 transition-colors">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-medium text-teal-300 border border-teal-400/40 bg-teal-400/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target={project.link === "#" ? undefined : "_blank"}
                rel={project.link === "#" ? undefined : "noreferrer"}
                className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-teal-400 hover:underline w-fit"
              >
                <span>{project.linkLabel || "View Project"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
