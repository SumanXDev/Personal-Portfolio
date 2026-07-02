import { useEffect, useRef } from "react";
import { synth } from "../hooks/audioEngine";

/*
  ParticleField — recreates the video's holographic "particle
  machine": a suspended cloud of glowing particles orbiting a
  core, with connective filaments and occasional RGB glitch
  bursts. Pulses in sync with the synth music when audio is on.
*/
export default function ParticleField({ density = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    let particles = [];
    let w, h, cx, cy;
    let t = 0;
    let glitchUntil = 0;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h / 2;
      seed();
    }

    function seed() {
      const count = Math.floor(Math.min(w, 900) * 0.28 * density);
      particles = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const radius = 40 + Math.random() ** 1.6 * Math.min(w, h) * 0.42;
        return {
          angle,
          radius,
          baseRadius: radius,
          speed: (0.0015 + Math.random() * 0.004) * (Math.random() < 0.5 ? 1 : -1),
          size: 0.6 + Math.random() * 1.8,
          drift: Math.random() * Math.PI * 2,
          hueRoll: Math.random(),
        };
      });
    }

    function frame() {
      t += 1;
      const level = synth.level(); // 0..1 music loudness
      const pulse = 1 + level * 0.5;

      ctx.clearRect(0, 0, w, h);

      // ambient core glow
      const coreR = Math.min(w, h) * (0.16 + level * 0.05);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 2.4);
      glow.addColorStop(0, `rgba(11, 230, 214, ${0.10 + level * 0.12})`);
      glow.addColorStop(0.5, "rgba(11, 230, 214, 0.03)");
      glow.addColorStop(1, "rgba(5, 7, 8, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // random glitch bursts (more likely on music peaks)
      if (!reduced && Math.random() < 0.004 + level * 0.01) glitchUntil = t + 8;
      const glitching = t < glitchUntil;

      const pts = [];
      for (const p of particles) {
        p.angle += p.speed * (reduced ? 0.3 : 1) * pulse;
        const wobble = Math.sin(t * 0.01 + p.drift) * 12;
        const r = (p.baseRadius + wobble) * (1 + level * 0.12);
        let x = cx + Math.cos(p.angle) * r;
        let y = cy + Math.sin(p.angle) * r * 0.72; // squashed orbit = machine-like

        if (glitching && Math.random() < 0.2) x += (Math.random() - 0.5) * 26;

        pts.push({ x, y });

        const cyanish = p.hueRoll < 0.82;
        const col = glitching && Math.random() < 0.3
          ? "255, 59, 107"
          : cyanish
            ? "11, 230, 214"
            : "232, 240, 242";
        const alpha = 0.25 + Math.abs(Math.sin(t * 0.02 + p.drift)) * 0.55 + level * 0.15;

        ctx.beginPath();
        ctx.arc(x, y, p.size * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col}, ${Math.min(alpha, 0.95)})`;
        ctx.fill();
      }

      // connective filaments (nearest-neighbor lines, sparse)
      ctx.lineWidth = 0.5;
      const step = Math.max(4, Math.floor(8 / density));
      for (let i = 0; i < pts.length; i += step) {
        const a = pts[i];
        const b = pts[(i + 7) % pts.length];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 110 * 110) {
          ctx.strokeStyle = `rgba(11, 230, 214, ${0.10 + level * 0.08})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // suspended "cables" from top — the machine rigging in the video
      ctx.strokeStyle = `rgba(151, 163, 171, 0.10)`;
      ctx.lineWidth = 1;
      for (let i = 0; i < 7; i++) {
        const x = cx + (i - 3) * (w * 0.09);
        const sway = Math.sin(t * 0.008 + i) * 8;
        ctx.beginPath();
        ctx.moveTo(x + sway * 0.3, 0);
        ctx.quadraticCurveTo(x + sway, h * 0.18, cx + (i - 3) * 34, cy - coreR * 1.15);
        ctx.stroke();
      }

      raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}
