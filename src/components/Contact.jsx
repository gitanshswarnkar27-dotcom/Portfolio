import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { profileData } from "../data/portfolioData";

export default function Contact() {
  const [formState, setFormState] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.user_name}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.user_name}\nEmail: ${formState.user_email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormState({ user_name: "", user_email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-32 px-6 bg-gradient-to-b from-slate-950/90 via-slate-950/80 to-slate-950/95"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-teal-400 mb-4">
            Let&rsquo;s Connect
          </h2>
          <p className="text-gray-300 text-base leading-relaxed mb-8 max-w-md">
            Have an ML project, internship, or collaboration in mind? Drop a message and let&rsquo;s build something impactful.
          </p>

          <div className="rounded-2xl border border-gray-700/60 bg-slate-900/30 backdrop-blur-sm p-8 sm:p-10 space-y-5">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-400/30 text-teal-400">
              <Mail className="w-6 h-6" />
            </div>

            <p className="text-gray-300 text-sm sm:text-base">
              {profileData.replyNote}
            </p>

            <div className="pt-2 space-y-3 text-sm text-gray-400">
              <a
                href={`mailto:${profileData.email}`}
                className="flex items-center gap-2.5 text-teal-400 hover:underline w-fit"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{profileData.email}</span>
              </a>

              {profileData.phone && (
                <a
                  href={`tel:${profileData.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 text-gray-300 hover:text-teal-400 transition-colors w-fit"
                >
                  <Phone className="w-4 h-4 shrink-0 text-gray-500" />
                  <span>{profileData.phone}</span>
                </a>
              )}

              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 text-gray-500" />
                <span>{profileData.location}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl bg-slate-900/70 backdrop-blur-sm border border-gray-700/60 p-7 sm:p-8 space-y-5"
        >
          <div>
            <label htmlFor="user_name" className="sr-only">
              Your Name
            </label>
            <input
              id="user_name"
              type="text"
              name="user_name"
              value={formState.user_name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full rounded-lg bg-slate-950 border border-gray-700 px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="user_email" className="sr-only">
              Email Address
            </label>
            <input
              id="user_email"
              type="email"
              name="user_email"
              value={formState.user_email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="w-full rounded-lg bg-slate-950 border border-gray-700 px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="message" className="sr-only">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formState.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              className="w-full rounded-lg bg-slate-950 border border-gray-700 px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-teal-500 hover:bg-teal-400 text-gray-950 font-semibold text-sm sm:text-base shadow-[0_0_25px_rgba(45,212,191,0.35)] hover:scale-[1.01] transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Send Message</span>
            <Send className="w-4 h-4" />
          </button>

          {submitted && (
            <div className="flex items-center gap-2 text-xs sm:text-sm text-teal-300 bg-teal-500/10 border border-teal-400/30 rounded-lg px-4 py-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-teal-400" />
              <span>Your email client has been opened with your message.</span>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}
