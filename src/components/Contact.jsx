import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Phone, Code2, CheckCircle2, Download } from "lucide-react";
import { profileData } from "../data/portfolioData";

export default function Contact() {
  const [formState, setFormState] = useState({
    user_name: "",
    user_email: "",
    user_phone: "",
    purpose: "Internship Opportunity",
    message: "",
  });
  const [showToast, setShowToast] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${formState.purpose}] Portfolio Inquiry from ${formState.user_name}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.user_name}\nEmail: ${formState.user_email}\nPhone: ${
        formState.user_phone || "N/A"
      }\nPurpose: ${formState.purpose}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    setShowToast(true);
    setFormState({
      user_name: "",
      user_email: "",
      user_phone: "",
      purpose: "Internship Opportunity",
      message: "",
    });
    setTimeout(() => setShowToast(false), 4500);
  };

  return (
    <footer
      id="contact"
      className="relative z-10 mt-12 border-t-2 border-white/60 px-[6%] lg:px-[10%] pt-14 pb-8"
    >
      {/* Top-right Toast notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            className="fixed top-24 right-6 z-50 bg-white text-[#333] px-5 py-3.5 rounded-lg shadow-[0_8px_28px_rgba(0,0,0,0.4)] border-l-4 border-[#0ef] flex items-center gap-2.5 text-sm font-medium"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Email client opened with your message!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 pb-12">
          {/* Left Column (.footer-left) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Let&rsquo;s Get <span className="text-[#0ef]">Connected</span>
              </h3>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-6 max-w-md">
                {profileData.availability}. Have an ML project, internship, or collaboration in mind?{" "}
                {profileData.replyNote}
              </p>

              {/* Circular Social Links (.social-media) */}
              <div className="flex items-center gap-4 mb-7">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full border-2 border-white/60 flex items-center justify-center text-white/85 hover:border-[#0ef] hover:bg-[#0ef] hover:text-[#000814] hover:shadow-[0_0_16px_#0ef] transition-all duration-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                </a>

                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full border-2 border-white/60 flex items-center justify-center text-white/85 hover:border-[#0ef] hover:bg-[#0ef] hover:text-[#000814] hover:shadow-[0_0_16px_#0ef] transition-all duration-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>

                <a
                  href={profileData.social.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode"
                  className="w-10 h-10 rounded-full border-2 border-white/60 flex items-center justify-center text-white/85 hover:border-[#0ef] hover:bg-[#0ef] hover:text-[#000814] hover:shadow-[0_0_16px_#0ef] transition-all duration-300"
                >
                  <Code2 className="w-5 h-5" />
                </a>

                <a
                  href={`mailto:${profileData.email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-full border-2 border-white/60 flex items-center justify-center text-white/85 hover:border-[#0ef] hover:bg-[#0ef] hover:text-[#000814] hover:shadow-[0_0_16px_#0ef] transition-all duration-300"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="space-y-3 text-sm text-white/75">
              <a
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-2.5 text-[#0ef] hover:underline w-fit"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{profileData.email}</span>
              </a>

              {profileData.phone && (
                <a
                  href={`tel:${profileData.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 text-white/80 hover:text-[#0ef] transition-colors w-fit"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#0ef]" />
                  <span>{profileData.phone}</span>
                </a>
              )}

              <div className="flex items-center gap-2.5 text-white/75">
                <MapPin className="w-4 h-4 shrink-0 text-[#0ef]" />
                <span>{profileData.location}</span>
              </div>

              <div className="pt-2">
                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ocean-btn-outline"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column (.contact form) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-5">
              Contact <span className="text-[#0ef]">Me</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="user_name" className="sr-only">
                  Name
                </label>
                <input
                  id="user_name"
                  type="text"
                  name="user_name"
                  value={formState.user_name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full rounded-[5px] bg-transparent backdrop-blur-md border border-white/15 px-4 py-3 text-sm text-white placeholder-white/60 focus:outline-none focus:border-[#0ef] transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="user_email" className="sr-only">
                    Email ID
                  </label>
                  <input
                    id="user_email"
                    type="email"
                    name="user_email"
                    value={formState.user_email}
                    onChange={handleChange}
                    placeholder="Email ID"
                    required
                    className="w-full rounded-[5px] bg-transparent backdrop-blur-md border border-white/15 px-4 py-3 text-sm text-white placeholder-white/60 focus:outline-none focus:border-[#0ef] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="user_phone" className="sr-only">
                    Contact Number
                  </label>
                  <input
                    id="user_phone"
                    type="tel"
                    name="user_phone"
                    value={formState.user_phone}
                    onChange={handleChange}
                    placeholder="Contact Number (Optional)"
                    className="w-full rounded-[5px] bg-transparent backdrop-blur-md border border-white/15 px-4 py-3 text-sm text-white placeholder-white/60 focus:outline-none focus:border-[#0ef] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="purpose" className="sr-only">
                  Purpose
                </label>
                <select
                  id="purpose"
                  name="purpose"
                  value={formState.purpose}
                  onChange={handleChange}
                  className="w-full rounded-[5px] bg-[#001428] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#0ef] transition-colors"
                >
                  <option value="Internship Opportunity">Internship Opportunity</option>
                  <option value="ML / Data Science Project">ML / Data Science Project</option>
                  <option value="Collaboration">Collaboration</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  required
                  className="w-full rounded-[5px] bg-transparent backdrop-blur-md border border-white/15 px-4 py-3 text-sm text-white placeholder-white/60 focus:outline-none focus:border-[#0ef] transition-colors resize-none"
                />
              </div>

              <div className="flex justify-center sm:justify-start pt-1">
                <button
                  type="submit"
                  className="px-9 py-2.5 rounded-[5px] border border-[#0ef] bg-white/[0.02] text-white font-semibold text-sm hover:bg-[#0ef] hover:text-[#000814] hover:shadow-[0_0_20px_rgba(0,238,255,0.5)] transition-all duration-300 cursor-pointer"
                >
                  Submit
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Bottom Copyright (.footer-bottom) */}
        <div className="pt-6 border-t border-white/15 text-center text-sm text-white/60">
          &copy; {profileData.year} {profileData.name}. Developer Portfolio.
        </div>
      </div>
    </footer>
  );
}
