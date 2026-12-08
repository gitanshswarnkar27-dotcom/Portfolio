import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, BarChart3, Rocket } from "lucide-react";
import { profileData } from "../data/portfolioData";

function ServiceIcon({ iconKey }) {
  if (iconKey === "ml") return <Brain className="w-11 h-11 text-[#0ef]" />;
  if (iconKey === "data") return <BarChart3 className="w-11 h-11 text-[#0ef]" />;
  return <Rocket className="w-11 h-11 text-[#0ef]" />;
}

function SpotlightCard({ item, index }) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className="relative overflow-hidden rounded-xl p-8 bg-white/[0.05] border border-[#0ef] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1.5"
    >
      {/* Interactive cyan spotlight */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle 180px at ${spot.x}% ${spot.y}%, rgba(14, 255, 255, 0.25), transparent 70%)`,
          opacity: spot.active ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 mix-blend-screen"
      />

      <div className="relative z-10">
        <div className="mb-5">
          <ServiceIcon iconKey={item.iconKey} />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
        <p className="text-sm text-white/75 leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative z-10 py-20 px-[6%] lg:px-[10%]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="ocean-subtitle mb-6">
            About <span className="text-white">Me</span>
          </h2>

          <div className="max-w-4xl mx-auto space-y-4 text-center text-white/80 text-base leading-relaxed mb-8">
            {profileData.about.paragraphs.map((p, idx) => (
              <p key={idx}>
                {p.before}
                <span className="text-[#0ef] font-medium">{p.highlight}</span>
                {p.after}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {profileData.about.details.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#0ef]/45 bg-white/[0.04] backdrop-blur-md px-4 py-3.5 text-center sm:text-left"
              >
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#0ef] mb-1">
                  {item.label}
                </p>
                <p className="text-sm text-white/90 font-medium">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 3 Spotlight Cards (Vaibhav's .services-list layout) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-10">
          {profileData.services.map((service, index) => (
            <SpotlightCard key={service.title} item={service} index={index} />
          ))}
        </div>

        {/* Competencies pills + CTA */}
        {profileData.about.competencies?.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {profileData.about.competencies.map((item) => (
              <span
                key={item}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-white/85 border border-[#0ef]/40 bg-white/[0.04] hover:border-[#0ef] hover:text-[#0ef] transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-4">
          <a href="#contact" className="ocean-btn">
            Let&rsquo;s Work Together
          </a>
        </div>
      </div>
    </section>
  );
}
