import { useEffect, useState } from "react";
import SplashPreloader from "./components/SplashPreloader";
import OceanBackground from "./components/OceanBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import CodingProfiles from "./components/CodingProfiles";
import Contact from "./components/Contact";
import FloatingWidgets from "./components/FloatingWidgets";

const SECTION_IDS = [
  "home",
  "about",
  "experience",
  "skills",
  "projects",
  "education",
  "profiles",
  "contact",
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.05,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen text-white/90">
      <SplashPreloader />
      <OceanBackground />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <CodingProfiles />
      </main>
      <Contact />
      <FloatingWidgets />
    </div>
  );
}
