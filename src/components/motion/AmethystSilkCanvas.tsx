import React, { useEffect, useRef } from 'react';

export interface AmethystSilkCanvasProps {
  variant?: 'dark' | 'light';
  intensity?: number;
  className?: string;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  speedY: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  gold: boolean;
}

const AmethystSilkCanvas: React.FC<AmethystSilkCanvasProps> = ({
  variant = 'dark',
  intensity = 1,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = true;
    let pageVisible = !document.hidden;
    let elapsed = 0;
    let lastTs = 0;

    const motes: Mote[] = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 0.6180339887) % 1,
      y: Math.random(),
      r: 1.2 + (i % 5) * 0.55,
      speedY: 0.014 + (i % 5) * 0.006,
      swayAmp: 0.018 + (i % 3) * 0.01,
      swaySpeed: 0.55 + (i % 4) * 0.24,
      phase: i * 1.15,
      gold: i % 2 === 0,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRibbon = (
      baseY: number,
      amp: number,
      freq: number,
      phase: number,
      thickness: number,
      colorTop: string,
      colorMid: string,
      strokeColor: string
    ) => {
      const steps = 22;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = t * width;
        const y =
          baseY +
          Math.sin(t * Math.PI * freq + phase) * amp +
          Math.cos(t * Math.PI * (freq * 0.55) - phase * 0.7) * (amp * 0.45);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      // Luminous silk top ridge line
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      for (let i = steps; i >= 0; i--) {
        const t = i / steps;
        const x = t * width;
        const y =
          baseY +
          thickness +
          Math.sin(t * Math.PI * freq + phase + 0.65) * (amp * 0.85) +
          Math.cos(t * Math.PI * (freq * 0.55) - phase * 0.6) * (amp * 0.35);
        ctx.lineTo(x, y);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, baseY - amp, 0, baseY + thickness + amp);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.38, colorTop);
      grad.addColorStop(0.62, colorMid);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fill();
    };

    const render = (ts: number) => {
      if (!visible || !pageVisible) {
        rafId = 0;
        lastTs = 0;
        return;
      }
      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = intensity;

      if (variant === 'dark') {
        drawRibbon(
          height * 0.24,
          height * 0.095,
          2.2,
          elapsed * 0.55,
          height * 0.28,
          'rgba(186,154,210,0.18)',
          'rgba(116,74,145,0.16)',
          'rgba(226,201,146,0.28)'
        );
        drawRibbon(
          height * 0.48,
          height * 0.11,
          1.9,
          elapsed * 0.42 + 2.0,
          height * 0.24,
          'rgba(197,160,89,0.15)',
          'rgba(226,201,146,0.08)',
          'rgba(248,244,240,0.22)'
        );
        drawRibbon(
          height * 0.72,
          height * 0.085,
          2.4,
          elapsed * 0.34 + 3.8,
          height * 0.28,
          'rgba(138,88,168,0.2)',
          'rgba(74,35,90,0.1)',
          'rgba(197,160,89,0.22)'
        );
      } else {
        drawRibbon(
          height * 0.58,
          height * 0.085,
          1.9,
          elapsed * 0.48,
          height * 0.26,
          'rgba(107,76,122,0.12)',
          'rgba(179,153,190,0.10)',
          'rgba(107,76,122,0.22)'
        );
        drawRibbon(
          height * 0.74,
          height * 0.065,
          2.3,
          elapsed * 0.36 + 1.9,
          height * 0.20,
          'rgba(197,160,89,0.15)',
          'rgba(226,201,146,0.06)',
          'rgba(197,160,89,0.3)'
        );
      }

      // Luminous floating pearl & gold motes
      for (const m of motes) {
        m.y -= m.speedY * dt;
        if (m.y < -0.05) m.y = 1.05;
        const px = (m.x + Math.sin(elapsed * m.swaySpeed + m.phase) * m.swayAmp) * width;
        const py = m.y * height;
        const alpha = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(elapsed * 1.9 + m.phase));
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        if (variant === 'dark') {
          ctx.fillStyle = m.gold
            ? `rgba(226,201,146,${alpha})`
            : `rgba(248,244,240,${alpha * 0.85})`;
        } else {
          ctx.fillStyle = m.gold
            ? `rgba(197,160,89,${alpha * 0.9})`
            : `rgba(107,76,122,${alpha * 0.65})`;
        }
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!rafId && visible && pageVisible) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(render);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01, rootMargin: '100px' }
    );
    io.observe(canvas);

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [variant, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
};

export default AmethystSilkCanvas;
