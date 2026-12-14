import { LitElement, html } from "lit";
import { property } from "lit/decorators.js";

interface Bird {
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  phase: number;
  tint: string;
}

interface Butterfly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  wingColor: string;
  spotColor: string;
  size: number;
}

interface Blossom {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  petals: 5 | 2;
  color: string;
  life?: number;
}

export class MoriWildlife extends LitElement {
  @property({ type: Boolean }) lush = true;
  @property({ type: Number }) flockTrigger = 0;

  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private birds: Bird[] = [];
  private butterflies: Butterfly[] = [];
  private blossoms: Blossom[] = [];
  private bursts: Blossom[] = [];
  private rafId = 0;
  private width = 0;
  private height = 0;
  private pointerX = -999;
  private pointerY = -999;
  private reducedMotion = false;
  private lastFlockTrigger = 0;

  createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.addEventListener("resize", this.handleResize);
    window.addEventListener("pointermove", this.handlePointer, { passive: true });
    window.addEventListener("pointerdown", this.handleClickBurst, { passive: true });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    cancelAnimationFrame(this.rafId);
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("pointermove", this.handlePointer);
    window.removeEventListener("pointerdown", this.handleClickBurst);
  }

  firstUpdated() {
    this.canvas = this.querySelector("canvas");
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    this.handleResize();
    this.seedWildlife();
    if (this.reducedMotion) {
      this.drawFrame(0);
    } else {
      this.rafId = requestAnimationFrame(this.loop);
    }
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has("flockTrigger") && this.flockTrigger > this.lastFlockTrigger) {
      this.lastFlockTrigger = this.flockTrigger;
      this.spawnFlock();
    }
  }

  private handlePointer = (e: PointerEvent) => {
    this.pointerX = e.clientX;
    this.pointerY = e.clientY;
  };

  private handleClickBurst = (e: PointerEvent) => {
    if (this.reducedMotion) return;
    const target = e.target as HTMLElement | null;
    if (target && target.closest("button, a, input, chameleon-switcher")) return;

    const palette = ["#F9A8D4", "#FDE047", "#5EEAD4", "#FDA4AF", "#A7F3D0"];
    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
      const speed = 1.2 + Math.random() * 2.2;
      this.bursts.push({
        x: e.clientX,
        y: e.clientY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        size: 5 + Math.random() * 4,
        petals: 5,
        color: palette[i % palette.length],
        life: 1.0
      });
    }
  };

  private handleResize = () => {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  };

  private seedWildlife() {
    const w = this.width || 1280;
    const h = this.height || 800;

    this.birds = Array.from({ length: 7 }, (_, i) => ({
      x: (w / 7) * i + Math.random() * 80,
      y: 48 + Math.random() * (h * 0.25),
      vx: 0.8 + Math.random() * 0.65,
      vy: (Math.random() - 0.5) * 0.14,
      scale: 0.78 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      tint: i % 2 === 0 ? "#F8FAFC" : "#D1FAE5"
    }));

    const bfSets = [
      { wing: "#FDE047", spot: "#FEF9C3" },
      { wing: "#5EEAD4", spot: "#CCFBF1" },
      { wing: "#FDA4AF", spot: "#FFE4E6" },
      { wing: "#C4B5FD", spot: "#EDE9FE" }
    ];
    this.butterflies = Array.from({ length: 9 }, (_, i) => ({
      x: Math.random() * w,
      y: h * 0.28 + Math.random() * (h * 0.6),
      vx: (Math.random() - 0.5) * 1.1,
      vy: (Math.random() - 0.5) * 0.7,
      phase: Math.random() * Math.PI * 2,
      wingColor: bfSets[i % bfSets.length].wing,
      spotColor: bfSets[i % bfSets.length].spot,
      size: 7 + Math.random() * 4
    }));

    const flowerPalette = ["#F9A8D4", "#FDE047", "#A7F3D0", "#FECDD3", "#FEF08A"];
    this.blossoms = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0.25 + Math.random() * 0.45,
      vy: 0.35 + Math.random() * 0.55,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.02,
      size: 5 + Math.random() * 4.5,
      petals: i % 2 === 0 ? 5 : 2,
      color: flowerPalette[i % flowerPalette.length]
    }));
  }

  private spawnFlock() {
    const baseY = 54 + Math.random() * 140;
    for (let i = 0; i < 6; i++) {
      this.birds.push({
        x: -30 - i * 36,
        y: baseY + (i % 2 === 0 ? i * 11 : -i * 9),
        vx: 2.0 + Math.random() * 0.65,
        vy: -0.14 + Math.random() * 0.1,
        scale: 0.85 + Math.random() * 0.45,
        phase: i * 0.85,
        tint: i % 2 === 0 ? "#FFFBEB" : "#A7F3D0"
      });
    }
    if (this.birds.length > 18) {
      this.birds = this.birds.slice(-15);
    }
  }

  private drawFlower(ctx: CanvasRenderingContext2D, b: Blossom, alpha: number) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = b.color;

    if (b.petals === 5) {
      for (let p = 0; p < 5; p++) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * p) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -b.size * 0.6, b.size * 0.36, b.size * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#F59E0B";
      ctx.beginPath();
      ctx.arc(0, 0, b.size * 0.24, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(0, 0, b.size, b.size * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawBird(ctx: CanvasRenderingContext2D, b: Bird, ts: number) {
    const flap = Math.sin(ts * 0.0085 + b.phase) * 7.5;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(b.scale, b.scale);

    // Subtle shadowed anime swallow silhouette with curved body & tail
    ctx.fillStyle = b.tint;
    ctx.strokeStyle = "rgba(10, 28, 20, 0.55)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-15, flap);
    ctx.quadraticCurveTo(-7, -7 - flap * 0.35, 0, -1);
    ctx.quadraticCurveTo(7, -7 - flap * 0.35, 15, flap);
    ctx.quadraticCurveTo(7, -2 - flap * 0.15, 2, 2.5);
    ctx.lineTo(-4, 6);
    ctx.lineTo(-2, 2.5);
    ctx.quadraticCurveTo(-8, -2 - flap * 0.15, -15, flap);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  private drawButterfly(ctx: CanvasRenderingContext2D, bf: Butterfly, ts: number) {
    const spread = 0.28 + Math.abs(Math.sin(ts * 0.015 + bf.phase)) * 0.78;
    ctx.save();
    ctx.translate(bf.x, bf.y);
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = bf.wingColor;

    // Upper wings
    ctx.beginPath();
    ctx.ellipse(-bf.size * 0.52 * spread, -2, bf.size * 0.72 * spread, bf.size * 0.56, -0.35, 0, Math.PI * 2);
    ctx.ellipse(bf.size * 0.52 * spread, -2, bf.size * 0.72 * spread, bf.size * 0.56, 0.35, 0, Math.PI * 2);
    ctx.fill();

    // Lower wings
    ctx.beginPath();
    ctx.ellipse(-bf.size * 0.4 * spread, 4, bf.size * 0.5 * spread, bf.size * 0.42, 0.25, 0, Math.PI * 2);
    ctx.ellipse(bf.size * 0.4 * spread, 4, bf.size * 0.5 * spread, bf.size * 0.42, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Wing spots + body
    ctx.fillStyle = bf.spotColor;
    ctx.beginPath();
    ctx.arc(-bf.size * 0.5 * spread, -2, bf.size * 0.2 * spread, 0, Math.PI * 2);
    ctx.arc(bf.size * 0.5 * spread, -2, bf.size * 0.2 * spread, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#142A1F";
    ctx.fillRect(-1, -bf.size * 0.45, 2, bf.size * 0.9);
    ctx.restore();
  }

  private loop = (ts: number) => {
    this.drawFrame(ts);
    this.rafId = requestAnimationFrame(this.loop);
  };

  private drawFrame(ts: number) {
    const ctx = this.ctx;
    if (!ctx) return;

    ctx.clearRect(0, 0, this.width, this.height);

    // 1. Drifting flowers & sunlit leaves
    const limit = this.lush ? this.blossoms.length : Math.floor(this.blossoms.length / 2);
    for (let i = 0; i < limit; i++) {
      const b = this.blossoms[i];
      if (!this.reducedMotion) {
        b.x += b.vx + Math.sin(ts * 0.0011 + i) * 0.38;
        b.y += b.vy;
        b.rot += b.vRot;
        if (b.y > this.height + 20) {
          b.y = -18;
          b.x = Math.random() * this.width;
        }
        if (b.x > this.width + 20) b.x = -18;
      }
      this.drawFlower(ctx, b, 0.72);
    }

    // 2. Click-triggered blossom bursts
    this.bursts = this.bursts.filter((b) => (b.life ?? 0) > 0.04);
    for (const b of this.bursts) {
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.03;
      b.rot += b.vRot;
      b.life = (b.life ?? 1) * 0.975;
      this.drawFlower(ctx, b, b.life ?? 0.5);
    }

    // 3. Soaring birds
    for (const b of this.birds) {
      if (!this.reducedMotion) {
        b.x += b.vx;
        b.y += b.vy + Math.sin(ts * 0.002 + b.phase) * 0.14;
        if (b.x > this.width + 45) {
          b.x = -45;
          b.y = 44 + Math.random() * (this.height * 0.25);
        }
      }
      this.drawBird(ctx, b, ts);
    }

    // 4. Fluttering butterflies
    const bfLimit = this.lush ? this.butterflies.length : 4;
    for (let i = 0; i < bfLimit; i++) {
      const bf = this.butterflies[i];
      if (!this.reducedMotion) {
        const dx = bf.x - this.pointerX;
        const dy = bf.y - this.pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 1) {
          bf.vx += (dx / dist) * 0.16;
          bf.vy += (dy / dist) * 0.16;
        }
        bf.vx = Math.max(-1.7, Math.min(1.7, bf.vx + (Math.random() - 0.5) * 0.09));
        bf.vy = Math.max(-1.2, Math.min(1.2, bf.vy + (Math.random() - 0.5) * 0.09));
        bf.x += bf.vx;
        bf.y += bf.vy;
        if (bf.x < 16 || bf.x > this.width - 16) bf.vx *= -1;
        if (bf.y < 70 || bf.y > this.height - 24) bf.vy *= -1;
      }
      this.drawButterfly(ctx, bf, ts);
    }
  }

  render() {
    return html`<canvas
      style="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;"
      aria-hidden="true"
    ></canvas>`;
  }
}

customElements.define("mori-wildlife", MoriWildlife);
