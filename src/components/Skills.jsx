import { motion } from "framer-motion";
import {
  Code2,
  Brain,
  BarChart3,
  Database,
  Wrench,
  Cpu,
} from "lucide-react";
import SkillIcon from "./SkillIcon";
import { profileData } from "../data/portfolioData";

function CategoryFrontIcon({ categoryKey }) {
  const iconClass = "w-12 h-12 text-[#0ef]";
  switch (categoryKey) {
    case "languages":
      return <Code2 className={iconClass} />;
    case "ml":
      return <Brain className={iconClass} />;
    case "data":
      return <BarChart3 className={iconClass} />;
    case "apps":
      return <Database className={iconClass} />;
    case "tools":
      return <Wrench className={iconClass} />;
    case "cs":
    default:
      return <Cpu className={iconClass} />;
  }
}

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 py-20 px-[6%] lg:px-[10%]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="ocean-subtitle mb-3">Skills</h2>
          <p className="text-center text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            Hover over a card to flip and explore my technical stack across languages, ML frameworks, and CS fundamentals.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-9">
          {profileData.skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              tabIndex={0}
              className="flip-card w-full sm:w-[300px] h-[300px] focus:outline-none"
            >
              <div className="flip-card-inner">
                {/* Front Face */}
                <div className="flip-card-front flex flex-col items-center justify-center p-8 text-center shadow-[0_0_24px_rgba(0,238,255,0.1)]">
                  <div className="mb-4">
                    <CategoryFrontIcon categoryKey={category.categoryKey} />
                  </div>
                  <h3 className="text-[22px] font-bold text-white">
                    {category.title}
                  </h3>
                  <span className="mt-3 text-xs text-[#0ef]/80 tracking-wider uppercase">
                    Hover to explore
                  </span>
                </div>

                {/* Back Face */}
                <div className="flip-card-back p-6 flex flex-col justify-between shadow-[0_0_28px_rgba(0,238,255,0.2)]">
                  <div>
                    <h4 className="text-lg font-bold text-[#0ef] mb-4">
                      {category.title}
                    </h4>
                    <ul className="space-y-2.5">
                      {category.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-center gap-3 text-[15px] text-white/90"
                        >
                          <div className="w-5 h-5 shrink-0 flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5">
                            <SkillIcon iconKey={item.iconKey} />
                          </div>
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-[13px] text-white/60 leading-snug pt-3 border-t border-white/10">
                    {category.note}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
