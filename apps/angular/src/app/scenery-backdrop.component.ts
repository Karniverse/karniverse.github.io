import { Component, input } from "@angular/core";
import type { SkyMood } from "./nature-canvas.component";

@Component({
  selector: "app-scenery-backdrop",
  standalone: true,
  template: `
    <div class="sky-backdrop" aria-hidden="true">
      <div class="sun-orb" [class.is-moon]="mood() === 'night'"></div>

      @if (mood() === 'night') {
        <div class="stars-layer"></div>
      }

      <!-- Drifting anime cumulus clouds -->
      <svg class="clouds-svg" viewBox="0 0 1440 340" preserveAspectRatio="none">
        <g class="cloud-group cloud-slow" fill="rgba(255,255,255,0.22)">
          <path
            d="M110,165 C110,130 145,108 180,115 C195,84 242,74 274,98 C302,88 338,106 344,136 C374,139 392,165 380,188 L112,188 Z"
          />
          <path
            d="M920,145 C920,104 964,76 1010,88 C1032,52 1094,46 1128,78 C1168,66 1212,92 1218,128 C1256,132 1276,166 1260,192 L922,192 Z"
          />
        </g>
        <g class="cloud-group cloud-fast" fill="rgba(255,255,255,0.16)">
          <path
            d="M480,220 C480,192 512,175 544,182 C558,154 602,148 630,170 C656,162 686,180 690,206 L482,206 Z"
          />
        </g>
      </svg>

      <!-- Layered mountain & cedar ridge silhouettes -->
      <svg class="hills-svg" viewBox="0 0 1440 300" preserveAspectRatio="none">
        <path
          class="hill-far"
          d="M0,210 Q180,135 370,180 T760,155 T1150,185 T1440,145 L1440,300 L0,300 Z"
        />
        <path
          class="hill-mid"
          d="M0,240 Q240,175 490,225 T980,200 T1440,220 L1440,300 L0,300 Z"
        />
        <path
          class="hill-near"
          d="M0,275 Q320,235 660,268 T1240,248 L1440,262 L1440,300 L0,300 Z"
        />
      </svg>
    </div>
  `,
  styles: [
    `
      .sky-backdrop {
        position: fixed;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background: linear-gradient(
          180deg,
          var(--sky-top) 0%,
          var(--sky-mid) 38%,
          var(--sky-low) 72%,
          var(--sky-horizon) 100%
        );
        transition: background 450ms ease;
        overflow: hidden;
      }

      .sun-orb {
        position: absolute;
        top: 12vh;
        right: 14vw;
        width: clamp(86px, 12vw, 150px);
        height: clamp(86px, 12vw, 150px);
        border-radius: 50%;
        background: var(--sun-core);
        box-shadow: 0 0 70px 28px var(--sun-glow);
        opacity: 0.92;
        transition: transform 500ms ease, box-shadow 500ms ease, background 500ms ease;
      }

      .sun-orb.is-moon {
        transform: translateY(-20px) scale(0.84);
        box-shadow: 0 0 46px 14px var(--sun-glow);
      }

      .stars-layer {
        position: absolute;
        inset: 0;
        background-image:
          radial-gradient(1.5px 1.5px at 14% 18%, #ffffff, transparent),
          radial-gradient(1.5px 1.5px at 28% 9%, #fef9c3, transparent),
          radial-gradient(2px 2px at 42% 24%, #e0f2fe, transparent),
          radial-gradient(1.5px 1.5px at 61% 14%, #ffffff, transparent),
          radial-gradient(1.5px 1.5px at 78% 28%, #fef08a, transparent),
          radial-gradient(2px 2px at 88% 12%, #ffffff, transparent),
          radial-gradient(1.2px 1.2px at 51% 38%, #e0f2fe, transparent),
          radial-gradient(1.2px 1.2px at 9% 34%, #ffffff, transparent);
        opacity: 0.85;
      }

      .clouds-svg {
        position: absolute;
        top: 4vh;
        left: 0;
        width: 100%;
        height: 40vh;
      }

      .cloud-slow {
        animation: driftSlow 65s linear infinite;
      }

      .cloud-fast {
        animation: driftSlow 45s linear infinite reverse;
      }

      .hills-svg {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 36vh;
      }

      .hill-far {
        fill: var(--hill-far);
        opacity: 0.88;
        transition: fill 450ms ease;
      }

      .hill-mid {
        fill: var(--hill-mid);
        opacity: 0.94;
        transition: fill 450ms ease;
      }

      .hill-near {
        fill: var(--hill-near);
        transition: fill 450ms ease;
      }

      @keyframes driftSlow {
        from {
          transform: translateX(-4%);
        }
        to {
          transform: translateX(4%);
        }
      }
    `
  ]
})
export class SceneryBackdropComponent {
  readonly mood = input<SkyMood>("golden");
}
