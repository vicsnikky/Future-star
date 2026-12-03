import React, { useEffect, useRef } from 'react';

interface ArcadeCanvasStageProps {
  variant: 'sprint' | 'ladder';
  progressCount: number;
  streak: number;
  multiplier?: number;
  burstKey: number;
  burstPositive: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export const ArcadeCanvasStage: React.FC<ArcadeCanvasStageProps> = ({
  variant,
  progressCount,
  streak,
  multiplier = 1,
  burstKey,
  burstPositive
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progressCount);
  const streakRef = useRef(streak);
  const multRef = useRef(multiplier);
  const particlesRef = useRef<Particle[]>([]);
  const displayStepRef = useRef(progressCount);

  useEffect(() => {
    progressRef.current = progressCount;
  }, [progressCount]);

  useEffect(() => {
    streakRef.current = streak;
  }, [streak]);

  useEffect(() => {
    multRef.current = multiplier;
  }, [multiplier]);

  useEffect(() => {
    if (burstKey === 0) return;
    const canvas = canvasRef.current;
    const w = canvas ? canvas.clientWidth || 640 : 640;
    const h = canvas ? canvas.clientHeight || 110 : 110;
    const cx = variant === 'ladder' ? Math.min(w - 48, 56 + progressRef.current * 24) : w * 0.5;
    const cy = variant === 'ladder' ? h * 0.45 : h * 0.5;

    const palette = burstPositive
      ? ['#fbbf24', '#34d399', '#38bdf8', '#f8fafc']
      : ['#fb7185', '#f43f5e', '#fca5a5'];

    const count = burstPositive ? 22 : 12;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const spd = 65 + Math.random() * 120;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        life: 0.65,
        maxLife: 0.65,
        color: palette[i % palette.length],
        size: 2.5 + Math.random() * 2.5
      });
    }
  }, [burstKey, burstPositive, variant]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const stars = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 73) % 1000,
      y: (i * 41) % 120,
      r: 0.9 + (i % 3) * 0.6,
      spd: 22 + (i % 5) * 14
    }));

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = canvas.clientWidth || 640;
      const cssH = canvas.clientHeight || 110;
      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Background sky gradient
      const bg = ctx.createLinearGradient(0, 0, cssW, cssH);
      bg.addColorStop(0, '#0f172a');
      bg.addColorStop(0.55, '#1e1b4b');
      bg.addColorStop(1, '#0c4a6e');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssW, cssH);

      // Moving starfield
      const speedMult = variant === 'sprint' ? 1 + Math.min(multRef.current, 5) * 0.65 : 0.7;
      ctx.fillStyle = 'rgba(224, 242, 254, 0.75)';
      for (const st of stars) {
        if (!reducedMotion) {
          st.x -= st.spd * speedMult * dt;
          if (st.x < 0) st.x += cssW;
        }
        const drawX = st.x % cssW;
        const drawY = (st.y / 120) * cssH;
        ctx.beginPath();
        ctx.arc(drawX, drawY, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (variant === 'sprint') {
        // Momentum track & orb streak meter
        const cx = cssW * 0.5;
        const cy = cssH * 0.54;
        const barW = Math.min(cssW - 64, 440);
        const startX = cx - barW / 2;
        const fillRatio = Math.min(1, streakRef.current / 10);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(startX, cy + 16, barW, 8);

        const barGrad = ctx.createLinearGradient(startX, 0, startX + barW, 0);
        barGrad.addColorStop(0, '#38bdf8');
        barGrad.addColorStop(0.5, '#34d399');
        barGrad.addColorStop(1, '#fbbf24');
        ctx.fillStyle = barGrad;
        ctx.fillRect(startX, cy + 16, barW * fillRatio, 8);

        // Animated energy runner gliding along track
        const runnerX = startX + barW * fillRatio;
        const bob = reducedMotion ? 0 : Math.sin(now * 0.007) * 4;
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(runnerX, cy - 2 + bob, 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = '800 12px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          `${multRef.current}× COMBO BOOST · ${progressRef.current} CORRECT`,
          cx,
          24
        );
      } else {
        // 2D Tower Ascent Platforms
        const smoothTarget = progressRef.current;
        displayStepRef.current += (smoothTarget - displayStepRef.current) * Math.min(1, dt * 8);

        const visibleSteps = 8;
        const baseStep = Math.max(0, Math.floor(displayStepRef.current) - 2);
        const spacing = (cssW - 80) / (visibleSteps - 1);

        for (let i = 0; i < visibleSteps; i++) {
          const stepNum = baseStep + i;
          const px = 40 + i * spacing;
          const py = cssH - 22 - i * 8;
          const reached = stepNum <= progressRef.current;

          ctx.fillStyle = reached ? '#34d399' : 'rgba(148, 163, 184, 0.35)';
          ctx.fillRect(px - 18, py, 36, 6);

          ctx.fillStyle = 'rgba(241, 245, 249, 0.8)';
          ctx.font = '700 10px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`F${stepNum + 1}`, px, py + 17);
        }

        // Climber Avatar positioned cleanly on active platform
        const relStep = displayStepRef.current - baseStep;
        const avatarX = 40 + Math.max(0, Math.min(visibleSteps - 1, relStep)) * spacing;
        const hop = reducedMotion ? 0 : Math.abs(Math.sin(now * 0.006)) * 5;
        const avatarY = cssH - 34 - Math.max(0, Math.min(visibleSteps - 1, relStep)) * 8 - hop;

        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(avatarX, avatarY, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.font = '900 10px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★', avatarX, avatarY + 3.5);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = '800 12px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`TOWER CLIMB · FLOOR ${progressRef.current + 1}`, 18, 22);
      }

      // Draw & update particle bursts
      const nextParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        p.life -= dt;
        if (p.life <= 0) continue;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 120 * dt;
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        nextParticles.push(p);
      }
      ctx.globalAlpha = 1;
      particlesRef.current = nextParticles;

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[108px] block border-b border-slate-800"
      aria-hidden="true"
    />
  );
};
