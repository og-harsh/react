import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Ultra-lightweight 3D-projected parametric ribbon / harmonic orbital sculpture
 * rendered on Canvas 2D (zero additional WebGL contexts, HiDPI crisp, 60fps).
 */
export default function StatementCanvas() {
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let inView = false;
    let rafId = null;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 1200;
      height = rect.height || 680;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const onMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.36;
      const rings = 9;
      const segments = 140;

      for (let r = 0; r < rings; r++) {
        const ringNorm = r / (rings - 1);
        const tiltX = 0.72 + (ringNorm - 0.5) * 0.55 + pointer.y * 0.14;
        const tiltY = time * 0.12 + ringNorm * 1.15 + pointer.x * 0.22;
        const cosX = Math.cos(tiltX);
        const sinX = Math.sin(tiltX);
        const cosY = Math.cos(tiltY);
        const sinY = Math.sin(tiltY);

        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          const wave = Math.sin(theta * 3 + time * 0.55 + r * 0.7) * 0.13;
          const rad = radius * (0.76 + ringNorm * 0.42 + wave);

          let x = Math.cos(theta) * rad;
          let y = Math.sin(theta) * rad * 0.62;
          let z = Math.sin(theta * 2 + r * 0.9) * radius * 0.22;

          // Rotate Y
          const x1 = x * cosY - z * sinY;
          const z1 = x * sinY + z * cosY;
          // Rotate X
          const y2 = y * cosX - z1 * sinX;

          const perspective = 900 / (900 + z1);
          const sx = cx + x1 * perspective;
          const sy = cy + y2 * perspective;

          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }

        const isAccent = r === 4 || r === 6;
        ctx.strokeStyle = isAccent
          ? `rgba(167, 139, 250, ${0.26 - Math.abs(ringNorm - 0.5) * 0.12})`
          : `rgba(245, 243, 240, ${0.11 - Math.abs(ringNorm - 0.5) * 0.05})`;
        ctx.lineWidth = isAccent ? 1.1 : 0.75;
        ctx.stroke();
      }

      // Luminous center node halo
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius * 1.15);
      grad.addColorStop(0, 'rgba(167, 139, 250, 0.14)');
      grad.addColorStop(0.45, 'rgba(124, 58, 237, 0.06)');
      grad.addColorStop(1, 'rgba(9, 9, 11, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    };

    // Draw initial crisp frame
    draw(1.2);

    const start = performance.now();
    const loop = (now) => {
      rafId = requestAnimationFrame(loop);
      if (!inView || prefersReduced) return;
      draw((now - start) / 1000 + 1.2);
    };
    if (!prefersReduced) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full"
    />
  );
}
