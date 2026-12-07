import { useEffect, useRef } from "react";

/**
 * Full-viewport fixed canvas rendering drifting teal/cyan bokeh particles.
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(75, Math.max(40, Math.floor((width * height) / 22000)));
    const particles = Array.from({ length: particleCount }, () => {
      const radius = Math.random() * 5.5 + 2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.45 + 0.12,
        hue: Math.random() > 0.3 ? "45, 212, 191" : "56, 189, 248",
      };
    });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -p.radius * 3) p.x = width + p.radius * 3;
        if (p.x > width + p.radius * 3) p.x = -p.radius * 3;
        if (p.y < -p.radius * 3) p.y = height + p.radius * 3;
        if (p.y > height + p.radius * 3) p.y = -p.radius * 3;

        const gradient = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.radius * 2.6
        );
        gradient.addColorStop(0, `rgba(${p.hue}, ${p.alpha})`);
        gradient.addColorStop(0.5, `rgba(${p.hue}, ${p.alpha * 0.45})`);
        gradient.addColorStop(1, `rgba(${p.hue}, 0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
