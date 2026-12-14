import {
  Component,
  ElementRef,
  effect,
  input,
  OnDestroy,
  OnInit,
  ViewChild
} from "@angular/core";

export type SkyMood = "dawn" | "noon" | "golden" | "night";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  alpha: number;
  phase: number;
  tint: string;
}

@Component({
  selector: "app-nature-canvas",
  standalone: true,
  template: `<canvas #canvas class="nature-canvas" aria-hidden="true"></canvas>`,
  styles: [
    `
      .nature-canvas {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 2;
      }
    `
  ]
})
export class NatureCanvasComponent implements OnInit, OnDestroy {
  @ViewChild("canvas", { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  readonly mood = input<SkyMood>("golden");
  readonly gustTick = input<number>(0);

  private ctx: CanvasRenderingContext2D | null = null;
  private particles: Particle[] = [];
  private rafId = 0;
  private width = 0;
  private height = 0;
  private windBoost = 0;
  private pointerX = 0.5;
  private reducedMotion = false;

  constructor() {
    effect(() => {
      const m = this.mood();
      this.recolorParticles(m);
      if (this.reducedMotion) this.drawFrame(0);
    });

    effect(() => {
      const tick = this.gustTick();
      if (tick > 0) {
        this.windBoost = 3.8;
      }
    });
  }

  ngOnInit(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext("2d");
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.handleResize();
    this.initParticles();

    window.addEventListener("resize", this.handleResize);
    window.addEventListener("pointermove", this.handlePointer, { passive: true });

    if (this.reducedMotion) {
      this.drawFrame(0);
    } else {
      this.rafId = requestAnimationFrame(this.loop);
    }
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("pointermove", this.handlePointer);
  }

  private handlePointer = (e: PointerEvent): void => {
    if (this.width > 0) {
      this.pointerX = e.clientX / this.width;
    }
  };

  private handleResize = (): void => {
    const canvas = this.canvasRef.nativeElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    canvas.width = Math.floor(this.width * dpr);
    canvas.height = Math.floor(this.height * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  };

  private paletteFor(mood: SkyMood): string[] {
    switch (mood) {
      case "dawn":
        return ["#ffd1dc", "#ffe4ec", "#fff5f7", "#fbcfe8"];
      case "noon":
        return ["#ffffff", "#fef9c3", "#e0f2fe", "#d9f99d"];
      case "night":
        return ["#bef264", "#fde047", "#7dd3fc", "#d9f99d"];
      case "golden":
      default:
        return ["#ffb7c5", "#ffd6a5", "#ffe5ec", "#ff9ebb"];
    }
  }

  private initParticles(): void {
    const count = this.width < 700 ? 28 : 48;
    const colors = this.paletteFor(this.mood());
    this.particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * (this.width || 1200),
      y: Math.random() * (this.height || 800),
      vx: 0.35 + Math.random() * 0.65,
      vy: 0.45 + Math.random() * 0.85,
      size: 4 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      alpha: 0.45 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      tint: colors[i % colors.length]
    }));
  }

  private recolorParticles(mood: SkyMood): void {
    const colors = this.paletteFor(mood);
    this.particles.forEach((p, i) => {
      p.tint = colors[i % colors.length];
    });
  }

  private loop = (ts: number): void => {
    this.drawFrame(ts);
    this.rafId = requestAnimationFrame(this.loop);
  };

  private drawFrame(ts: number): void {
    const ctx = this.ctx;
    if (!ctx) return;

    ctx.clearRect(0, 0, this.width, this.height);
    const mood = this.mood();
    const breeze = (this.pointerX - 0.5) * 0.9 + this.windBoost;
    this.windBoost *= 0.96;

    for (const p of this.particles) {
      if (!this.reducedMotion) {
        if (mood === "night") {
          p.x += Math.sin(ts * 0.001 + p.phase) * 0.35 + breeze * 0.4;
          p.y += Math.cos(ts * 0.0008 + p.phase) * 0.35 - 0.15;
        } else {
          p.x += p.vx + Math.sin(ts * 0.0012 + p.phase) * 0.4 + breeze;
          p.y += p.vy;
          p.rot += p.vRot + this.windBoost * 0.02;
        }

        if (p.x > this.width + 24) p.x = -24;
        if (p.x < -24) p.x = this.width + 24;
        if (p.y > this.height + 24) {
          p.y = -20;
          p.x = Math.random() * this.width;
        }
        if (p.y < -24) {
          p.y = this.height + 20;
        }
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (mood === "night") {
        const pulse = 0.45 + 0.55 * Math.sin(ts * 0.003 + p.phase);
        ctx.globalAlpha = p.alpha * pulse;
        ctx.shadowColor = p.tint;
        ctx.shadowBlur = 12;
        ctx.fillStyle = p.tint;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else if (mood === "noon") {
        ctx.globalAlpha = p.alpha * 0.85;
        ctx.strokeStyle = p.tint;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.28, 0, Math.PI * 2);
        ctx.moveTo(0, 0);
        ctx.lineTo(0, p.size * 1.1);
        ctx.stroke();
      } else {
        // Sakura petal silhouette
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.tint;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.4, p.size * 0.75, p.size * 0.65, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.65, -p.size * 0.85, -p.size * 0.4, 0, -p.size);
        ctx.fill();
      }

      ctx.restore();
    }
  }
}
