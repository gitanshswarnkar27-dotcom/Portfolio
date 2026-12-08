import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Trophy, CheckCircle2, FolderGit2, Users } from "lucide-react";
import { profileData } from "../data/portfolioData";

function LeetCodeBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
      <path
        d="M13.483 2.138a1.25 1.25 0 0 0-1.768 0L4.4 9.454a4.25 4.25 0 0 0 0 6.01l4.886 4.886a4.25 4.25 0 0 0 6.01 0l3.018-3.018a1.25 1.25 0 1 0-1.768-1.768l-3.018 3.018a1.75 1.75 0 0 1-2.474 0L6.168 13.696a1.75 1.75 0 0 1 0-2.474l7.315-7.316a1.25 1.25 0 0 0 0-1.768Z"
        fill="#FFA116"
      />
      <path
        d="M10.75 12.25a1.25 1.25 0 0 1 1.25-1.25h7.75a1.25 1.25 0 1 1 0 2.5H12a1.25 1.25 0 0 1-1.25-1.25Z"
        fill="#E2E8F0"
      />
    </svg>
  );
}

function GitHubBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-[#0ef]" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export default function CodingProfiles() {
  const { leetcode, github } = profileData.codingProfiles;
  const [lcStats, setLcStats] = useState(leetcode.fallbackStats);
  const [ghStats, setGhStats] = useState(github.fallbackStats);

  useEffect(() => {
    const controller = new AbortController();

    async function loadLiveStats() {
      try {
        const [lcProfileRes, lcSolvedRes] = await Promise.allSettled([
          fetch(`https://alfa-leetcode-api.onrender.com/${leetcode.username}`, {
            signal: controller.signal,
          }),
          fetch(`https://alfa-leetcode-api.onrender.com/${leetcode.username}/solved`, {
            signal: controller.signal,
          }),
        ]);

        let nextLc = { ...leetcode.fallbackStats };
        if (lcProfileRes.status === "fulfilled" && lcProfileRes.value.ok) {
          const data = await lcProfileRes.value.json();
          if (typeof data.ranking === "number" && data.ranking > 0) {
            nextLc.ranking = data.ranking;
          }
        }
        if (lcSolvedRes.status === "fulfilled" && lcSolvedRes.value.ok) {
          const solved = await lcSolvedRes.value.json();
          if (typeof solved.solvedProblem === "number") {
            nextLc.totalSolved = solved.solvedProblem;
            nextLc.easy = solved.easySolved ?? nextLc.easy;
            nextLc.medium = solved.mediumSolved ?? nextLc.medium;
            nextLc.hard = solved.hardSolved ?? nextLc.hard;
          }
        }
        setLcStats(nextLc);
      } catch {
        // Silent fallback to verified snapshot
      }

      try {
        const ghRes = await fetch(
          `https://api.github.com/users/${github.username}`,
          { signal: controller.signal }
        );
        if (ghRes.ok) {
          const ghData = await ghRes.json();
          setGhStats({
            publicRepos:
              typeof ghData.public_repos === "number"
                ? ghData.public_repos
                : github.fallbackStats.publicRepos,
            followers:
              typeof ghData.followers === "number"
                ? ghData.followers
                : github.fallbackStats.followers,
          });
        }
      } catch {
        // Silent fallback to verified snapshot
      }
    }

    loadLiveStats();
    return () => controller.abort();
  }, [leetcode.username, leetcode.fallbackStats, github.username, github.fallbackStats]);

  return (
    <section id="profiles" className="relative z-10 py-20 px-[6%] lg:px-[10%]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="ocean-subtitle mb-3">
            Coding <span className="text-white">Profiles</span>
          </h2>
          <p className="text-center text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            Explore my Data Structures &amp; Algorithms rank and solved questions on LeetCode and repositories on GitHub.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LeetCode Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="group rounded-[15px] p-7 bg-white/[0.03] backdrop-blur-md border border-[#0ef] hover:shadow-[0_0_32px_rgba(0,238,255,0.22)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#0ef]/10 border border-[#0ef]/40 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <LeetCodeBadgeIcon />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#0ef]">
                    {leetcode.platform}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 italic">
                    @{leetcode.username}
                  </p>
                </div>
              </div>

              <span className="shrink-0 px-3 py-1 rounded-full text-xs font-semibold text-[#0ef] bg-[#0ef]/10 border border-[#0ef]/35">
                {leetcode.tagline}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="rounded-xl bg-[#000814]/60 border border-[#0ef]/30 p-4">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#0ef] font-semibold mb-1">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Global Rank</span>
                </div>
                <p className="text-2xl font-bold text-white">
                  #{lcStats.ranking.toLocaleString()}
                </p>
              </div>

              <div className="rounded-xl bg-[#000814]/60 border border-[#0ef]/30 p-4">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#0ef] font-semibold mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Total Questions</span>
                </div>
                <p className="text-2xl font-bold text-white">
                  {lcStats.totalSolved}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              <span className="px-3 py-1 rounded-full text-xs font-medium text-emerald-300 border border-emerald-400/35 bg-emerald-400/10">
                Easy: {lcStats.easy}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium text-amber-300 border border-amber-400/35 bg-amber-400/10">
                Medium: {lcStats.medium}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium text-rose-300 border border-rose-400/35 bg-rose-400/10">
                Hard: {lcStats.hard}
              </span>
            </div>

            <p className="text-white/75 text-sm leading-relaxed mb-7">
              {leetcode.description}
            </p>

            <a
              href={profileData.social.leetcode}
              target="_blank"
              rel="noreferrer"
              className="mt-auto ocean-btn w-full sm:w-fit"
            >
              <span>{leetcode.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* GitHub Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="group rounded-[15px] p-7 bg-white/[0.03] backdrop-blur-md border border-[#0ef] hover:shadow-[0_0_32px_rgba(0,238,255,0.22)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#0ef]/10 border border-[#0ef]/40 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <GitHubBadgeIcon />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#0ef]">
                    {github.platform}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 italic">
                    @{github.username}
                  </p>
                </div>
              </div>

              <span className="shrink-0 px-3 py-1 rounded-full text-xs font-semibold text-[#0ef] bg-[#0ef]/10 border border-[#0ef]/35">
                {github.tagline}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="rounded-xl bg-[#000814]/60 border border-[#0ef]/30 p-4">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#0ef] font-semibold mb-1">
                  <FolderGit2 className="w-3.5 h-3.5" />
                  <span>Repositories</span>
                </div>
                <p className="text-2xl font-bold text-white">
                  {ghStats.publicRepos}
                </p>
              </div>

              <div className="rounded-xl bg-[#000814]/60 border border-[#0ef]/30 p-4">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#0ef] font-semibold mb-1">
                  <Users className="w-3.5 h-3.5" />
                  <span>Followers</span>
                </div>
                <p className="text-2xl font-bold text-white">
                  {ghStats.followers}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              {github.highlights.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full text-xs font-medium text-[#0ef] border border-[#0ef]/40 bg-[#0ef]/10"
                >
                  {item}
                </span>
              ))}
            </div>

            <p className="text-white/75 text-sm leading-relaxed mb-7">
              {github.description}
            </p>

            <a
              href={profileData.social.github}
              target="_blank"
              rel="noreferrer"
              className="mt-auto ocean-btn w-full sm:w-fit"
            >
              <span>{github.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
