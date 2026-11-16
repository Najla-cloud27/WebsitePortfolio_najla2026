import { useEffect, useRef } from 'react';

/**
 * Lightweight interactive 3D particle field rendered on a 2D canvas.
 * - Perspective projection gives the particles real depth.
 * - The field gently reacts to the pointer position.
 * - It pauses when off-screen or when the tab is hidden.
 * - It renders a single static frame when reduced motion is requested.
 */
function ParticleField({ className = '', density = 1 }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reduceMotion.matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let running = true;
    let visible = true;
    let disposed = false;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let particles = [];

    const particleCount = () => {
      const base = window.innerWidth < 640 ? 44 : window.innerWidth < 1024 ? 68 : 92;
      return Math.round(base * density);
    };

    const createParticles = () => {
      particles = Array.from({ length: particleCount() }, () => ({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        z: Math.random(),
        radius: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.00028 + 0.00009,
        hue: Math.random() > 0.5 ? 258 : 222,
        twinkle: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      if (prefersReduced) drawFrame(0, true);
    };

    const drawFrame = (time, staticFrame = false) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const focal = Math.min(width, height) * 1.15 + 240;
      const depthRange = 1500;
      const parallaxX = pointer.x * 46;
      const parallaxY = pointer.y * 34;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!staticFrame) {
          p.z -= p.speed * 16;
          if (p.z <= 0.04) {
            p.z = 1;
            p.x = (Math.random() - 0.5) * 2;
            p.y = (Math.random() - 0.5) * 2;
          }
        }

        const depth = 260 + p.z * depthRange;
        const scale = focal / depth;
        const sx = cx + p.x * width * 0.62 * scale + parallaxX * (1.2 - p.z);
        const sy = cy + p.y * height * 0.62 * scale + parallaxY * (1.2 - p.z);
        const radius = Math.max(0.5, p.radius * scale * 1.35);
        const alpha = Math.min(0.9, (1 - p.z) * 0.85 + 0.12);
        const twinkle = staticFrame ? 1 : 0.82 + Math.sin(time * 0.0012 + p.twinkle) * 0.18;

        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) continue;

        const gradient = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 6);
        gradient.addColorStop(0, `hsla(${p.hue}, 95%, 72%, ${alpha * twinkle})`);
        gradient.addColorStop(0.35, `hsla(${p.hue}, 92%, 68%, ${alpha * 0.42 * twinkle})`);
        gradient.addColorStop(1, 'hsla(250, 90%, 60%, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(sx, sy, radius * 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `hsla(0, 0%, 100%, ${alpha * 0.85 * twinkle})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Soft connection lines near the pointer create the interactive "constellation" feel.
        if (!staticFrame && i < 44) {
          const dx = sx - (cx + pointer.x * width * 0.35);
          const dy = sy - (cy + pointer.y * height * 0.35);
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            ctx.strokeStyle = `hsla(228, 92%, 72%, ${(1 - dist / 150) * 0.22})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(cx + pointer.x * width * 0.35, cy + pointer.y * height * 0.35);
            ctx.stroke();
          }
        }
      }
    };

    const tick = (time) => {
      if (disposed) return;
      if (!visible || !running) {
        frame = 0;
        return;
      }
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;
      drawFrame(time);
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame) return;
      if (prefersReduced) {
        drawFrame(0, true);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event) => {
      pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleVisibility = () => {
      running = !document.hidden;
      if (running && visible) start();
      else {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const handleMotionChange = (event) => {
      prefersReduced = event.matches;
      window.cancelAnimationFrame(frame);
      frame = 0;
      if (prefersReduced) drawFrame(0, true);
      else if (visible) start();
    };

    let resizeFrame = 0;
    const handleResize = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(resize);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: 0 }
    );
    observer.observe(wrap);

    resize();
    start();

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    reduceMotion.addEventListener?.('change', handleMotionChange);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      reduceMotion.removeEventListener?.('change', handleMotionChange);
    };
  }, [density]);

  return (
    <div ref={wrapRef} className={`pointer-events-none ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

export default ParticleField;
