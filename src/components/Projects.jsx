import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Film,
  ShieldCheck,
  AlertTriangle,
  BarChart3,
} from "lucide-react";
import { profileData } from "../data/portfolioData";

function ProjectTitleIcon({ theme }) {
  const cls = "w-5 h-5 text-[#0ef] shrink-0";
  switch (theme) {
    case "recommender":
      return <Film className={cls} />;
    case "spam":
      return <ShieldCheck className={cls} />;
    case "fraud":
      return <AlertTriangle className={cls} />;
    case "netflix":
    default:
      return <BarChart3 className={cls} />;
  }
}

function ProjectPreviewVisual({ project }) {
  const { previewTheme, number, badge } = project;

  return (
    <div className="relative w-full h-full min-h-[220px] md:min-h-[260px] bg-gradient-to-br from-[#001428] via-[#001f3f] to-[#000814] flex flex-col justify-between p-5 overflow-hidden select-none">
      {/* Subtle ocean grid & glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,238,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,238,255,0.22) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-[#0ef]/15 blur-2xl" />

      {/* Top badge bar */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-[#0ef] px-2.5 py-1 rounded-md bg-[#0ef]/10 border border-[#0ef]/30">
          #{number}
        </span>
        {badge && (
          <span className="text-[11px] font-medium text-white/90 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 truncate">
            {badge}
          </span>
        )}
      </div>

      {/* Center stylized UI preview per project */}
      <div className="relative z-10 my-4 transition-transform duration-400 group-hover:scale-105">
        {previewTheme === "recommender" && (
          <div className="rounded-xl bg-[#000814]/80 border border-[#0ef]/35 p-3.5 space-y-2.5 shadow-[0_0_24px_rgba(0,238,255,0.12)]">
            <div className="flex items-center justify-between text-[11px] text-[#0ef]">
              <span className="font-semibold">Cosine Similarity Match</span>
              <span className="font-mono">TMDB Live</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["98%", "94%", "91%"].map((score, i) => (
                <div
                  key={i}
                  className="rounded-lg bg-white/[0.05] border border-white/10 p-2 text-center"
                >
                  <div className="h-7 rounded bg-gradient-to-br from-[#0ef]/30 to-[#0077b6]/30 mb-1.5 flex items-center justify-center">
                    <Film className="w-3.5 h-3.5 text-[#0ef]" />
                  </div>
                  <span className="text-[10px] font-mono text-white/80">
                    {score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {previewTheme === "spam" && (
          <div className="rounded-xl bg-[#000814]/80 border border-[#0ef]/35 p-3.5 space-y-2.5 shadow-[0_0_24px_rgba(0,238,255,0.12)]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#0ef]">
                SENTRY / SCAN
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                97% ACC
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px] text-white/75">
                <span>TF-IDF Vectorizer</span>
                <span>Active</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[97%] rounded-full bg-gradient-to-r from-[#0ef] to-emerald-400" />
              </div>
              <div className="flex items-center justify-between text-[10px] text-white/60 pt-1">
                <span>Logistic Regression</span>
                <span className="text-[#0ef]">Spam / Ham</span>
              </div>
            </div>
          </div>
        )}

        {previewTheme === "fraud" && (
          <div className="rounded-xl bg-[#000814]/80 border border-[#0ef]/35 p-3.5 space-y-2.5 shadow-[0_0_24px_rgba(0,238,255,0.12)]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-[#0ef]">XGBoost Risk Engine</span>
              <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
            </div>
            <div className="flex items-end gap-1.5 h-12 pt-1">
              {[38, 62, 28, 86, 44, 92, 34].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t ${
                    h > 80
                      ? "bg-amber-400/80 shadow-[0_0_10px_rgba(251,191,36,0.45)]"
                      : "bg-[#0ef]/55"
                  }`}
                />
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-white/65 font-mono">
              <span>Tx Monitor</span>
              <span className="text-amber-300">Anomaly Flagged</span>
            </div>
          </div>
        )}

        {previewTheme === "netflix" && (
          <div className="rounded-xl bg-[#000814]/80 border border-[#0ef]/35 p-3.5 space-y-2.5 shadow-[0_0_24px_rgba(0,238,255,0.12)]">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-[#0ef]">Catalog Insights</span>
              <span className="font-mono text-white/70">SQL + BI</span>
            </div>
            <div className="space-y-1.5">
              {[
                { label: "Movies", pct: "69%" },
                { label: "TV Shows", pct: "31%" },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between text-[10px] text-white/75">
                    <span>{row.label}</span>
                    <span>{row.pct}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      style={{ width: row.pct }}
                      className="h-full rounded-full bg-[#0ef]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom category tag */}
      <div className="relative z-10 text-[10px] font-semibold tracking-widest uppercase text-[#0ef]/85">
        {project.category}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-20 px-[6%] lg:px-[10%]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="ocean-subtitle mb-3">Projects</h2>
          <p className="text-center text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            End-to-end machine learning, NLP, and data analytics applications built to solve real-world problems.
          </p>
        </motion.div>

        {/* Vertical stack of horizontal split .project-box cards */}
        <div className="grid grid-cols-1 gap-9">
          {profileData.projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group flex flex-col md:flex-row rounded-[15px] bg-white/[0.03] border border-[#0ef] overflow-hidden backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_0_32px_rgba(0,238,255,0.22)] transition-all duration-300"
            >
              {/* Left Image / Preview Pane (.project-img) */}
              <div className="md:w-[34%] lg:w-[35%] shrink-0 border-b md:border-b-0 md:border-r border-[#0ef]/40 overflow-hidden">
                <ProjectPreviewVisual project={project} />
              </div>

              {/* Right Content Pane (.project-info) */}
              <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between text-white/90">
                <div>
                  {/* .project-header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="inline-flex items-center gap-2.5 text-xl sm:text-[22px] font-bold text-[#0ef] leading-snug">
                        <ProjectTitleIcon theme={project.previewTheme} />
                        <span>{project.title}</span>
                      </h3>
                      <p className="text-[13px] italic text-white/60 mt-1">
                        {project.category}
                        {project.badge ? ` · ${project.badge}` : ""}
                      </p>
                    </div>

                    <a
                      href={project.link}
                      target={project.link === "#" ? undefined : "_blank"}
                      rel={project.link === "#" ? undefined : "noreferrer"}
                      className="ocean-btn-outline shrink-0"
                    >
                      <span>{project.linkLabel || "View Project"}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Summary */}
                  <p className="text-[15px] font-semibold text-white/90 leading-relaxed mb-3">
                    {project.description}
                  </p>

                  {/* Bulleted highlights (.project-bullets) */}
                  {project.highlights?.length > 0 && (
                    <ul className="space-y-1.5 text-[14.5px] text-white/65 leading-relaxed mb-5">
                      {project.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5">
                          <span className="text-[#0ef] font-bold leading-5">
                            &bull;
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Tech Stack Footer */}
                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-white mr-1">
                    Tech Stack:
                  </span>
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-medium text-[#0ef] border border-[#0ef]/45 bg-[#0ef]/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
