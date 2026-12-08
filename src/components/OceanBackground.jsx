const BUBBLES = [
  { left: "6%", size: 10, duration: "14s", delay: "0s" },
  { left: "14%", size: 14, duration: "19s", delay: "3s" },
  { left: "23%", size: 8, duration: "12s", delay: "1.5s" },
  { left: "34%", size: 12, duration: "17s", delay: "5s" },
  { left: "45%", size: 9, duration: "15s", delay: "2s" },
  { left: "56%", size: 15, duration: "21s", delay: "6s" },
  { left: "67%", size: 11, duration: "16s", delay: "0.8s" },
  { left: "76%", size: 13, duration: "18s", delay: "4s" },
  { left: "86%", size: 9, duration: "13s", delay: "2.5s" },
  { left: "93%", size: 12, duration: "20s", delay: "7s" },
];

export default function OceanBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Subtle deep-ocean glow pools */}
      <div className="absolute -top-40 left-1/4 w-[520px] h-[520px] rounded-full bg-[#0ef]/[0.04] blur-3xl" />
      <div className="absolute bottom-0 right-1/5 w-[480px] h-[480px] rounded-full bg-[#0077b6]/[0.08] blur-3xl" />

      {/* Rising ocean bubbles */}
      {BUBBLES.map((bubble, idx) => (
        <span
          key={idx}
          style={{
            left: bubble.left,
            bottom: "-40px",
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            animation: `oceanRise ${bubble.duration} linear ${bubble.delay} infinite`,
          }}
          className="absolute rounded-full bg-white/10 border border-[#0ef]/20 shadow-[0_0_8px_rgba(0,238,255,0.18)]"
        />
      ))}
    </div>
  );
}
