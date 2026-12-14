import { useEffect, useRef } from "react";

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: "cyan" | "indigo" | "white";
}

function createStars(width: number, height: number): StarNode[] {
  const area = width * height;
  const count = Math.max(42, Math.min(115, Math.floor(area / 14500)));
  const stars: StarNode[] = [];
  for (let i = 0; i < count; i++) {
    const roll = Math.random();
    const hue: StarNode["hue"] = roll < 0.28 ? "cyan" : roll < 0.56 ? "indigo" : "white";
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: 0.9 + Math.random() * 1.6,
      alpha: 0.32 + Math.random() * 0.58,
      hue
    });
  }
  return stars;
}

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = createStars(width, height);
    let animId = 0;

    const pointer = {
      x: width * 0.5,
      y: height * 0.35,
      active: false
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const linkDistance = 128;
      const pointerRadius = 185;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        if (animate) {
          if (pointer.active) {
            const dx = pointer.x - s.x;
            const dy = pointer.y - s.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 25 && distSq < pointerRadius * pointerRadius) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / pointerRadius) * 0.032;
              // Gentle gravitational pull + subtle orbital tangent swirl
              s.vx += (dx / dist) * pull - (dy / dist) * pull * 0.35;
              s.vy += (dy / dist) * pull + (dx / dist) * pull * 0.35;
            }
          }

          s.vx *= 0.985;
          s.vy *= 0.985;
          const speed = Math.hypot(s.vx, s.vy);
          if (speed > 1.35) {
            s.vx = (s.vx / speed) * 1.35;
            s.vy = (s.vy / speed) * 1.35;
          }

          s.x += s.vx;
          s.y += s.vy;

          if (s.x < -12) s.x = width + 12;
          if (s.x > width + 12) s.x = -12;
          if (s.y < -12) s.y = height + 12;
          if (s.y > height + 12) s.y = -12;
        }

        // Draw constellation filaments
        for (let j = i + 1; j < stars.length; j++) {
          const other = stars[j];
          const dx = s.x - other.x;
          const dy = s.y - other.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistance * linkDistance) {
            const alpha = (1 - Math.sqrt(d2) / linkDistance) * 0.16;
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        // Pointer tether filaments
        if (pointer.active && animate) {
          const pdx = pointer.x - s.x;
          const pdy = pointer.y - s.y;
          const pd2 = pdx * pdx + pdy * pdy;
          if (pd2 < pointerRadius * pointerRadius) {
            const pAlpha = (1 - Math.sqrt(pd2) / pointerRadius) * 0.28;
            ctx.strokeStyle = `rgba(34, 211, 238, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        // Draw star node
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        if (s.hue === "cyan") {
          ctx.fillStyle = `rgba(34, 211, 238, ${s.alpha})`;
        } else if (s.hue === "indigo") {
          ctx.fillStyle = `rgba(129, 140, 248, ${s.alpha})`;
        } else {
          ctx.fillStyle = `rgba(248, 250, 252, ${(s.alpha * 0.85).toFixed(3)})`;
        }
        ctx.fill();
      }
    };

    const loop = () => {
      if (reduceMotion) return;
      drawFrame(true);
      animId = window.requestAnimationFrame(loop);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      window.cancelAnimationFrame(animId);
      if (reduceMotion) {
        drawFrame(false);
      } else {
        animId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    if (reduceMotion) {
      drawFrame(false);
    } else {
      animId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" />;
}
