import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { useRef } from "react";

interface GlassCardProps {
  id?: string;
  className?: string;
  as?: "section" | "article" | "div";
  tilt3D?: boolean;
  ariaLabelledBy?: string;
  children: ReactNode;
}

export function GlassCard({
  id,
  className = "",
  as = "section",
  tilt3D = false,
  ariaLabelledBy,
  children
}: GlassCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty("--mx", `${x.toFixed(1)}px`);
    el.style.setProperty("--my", `${y.toFixed(1)}px`);
    el.style.setProperty("--glow-opacity", "1");

    if (tilt3D && e.pointerType === "mouse") {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReduced && rect.width > 0 && rect.height > 0) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        const rotateY = px * 5.5;
        const rotateX = -py * 5.5;
        el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
      }
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--glow-opacity", "0");
    if (tilt3D) {
      el.style.transform = "";
    }
  };

  const Tag = as;

  return (
    <Tag
      ref={cardRef as never}
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`glass-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ "--mx": "50%", "--my": "50%" } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
