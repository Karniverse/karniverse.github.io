import { LitElement, html } from "lit";

export class ForestScenery extends LitElement {
  private reducedMotion = false;

  createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!this.reducedMotion) {
      window.addEventListener("pointermove", this.handlePointer, { passive: true });
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("pointermove", this.handlePointer);
  }

  private handlePointer = (e: PointerEvent) => {
    const nx = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
    const ny = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    this.style.setProperty("--px", nx.toFixed(3));
    this.style.setProperty("--py", ny.toFixed(3));
  };

  render() {
    return html`
      <div class="diorama-bg" aria-hidden="true">
        <!-- Sunbeams / Komorebi -->
        <div class="sunbeams"></div>

        <!-- Parallax Back Layer: Sunlit Anime Canopy & Distant Peaks -->
        <svg class="layer-far" viewBox="0 0 1440 420" preserveAspectRatio="none">
          <defs>
            <linearGradient id="mistHill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2D6A4F" stop-opacity="0.72" />
              <stop offset="100%" stop-color="#143626" stop-opacity="0.95" />
            </linearGradient>
          </defs>
          <path
            fill="url(#mistHill)"
            d="M0,260 Q180,150 380,220 T790,175 T1180,210 T1440,165 L1440,420 L0,420 Z"
          />
          <!-- Distant misty pine silhouettes -->
          <g fill="#194430" opacity="0.78">
            <polygon points="80,350 120,175 160,350" />
            <polygon points="145,360 195,155 245,360" />
            <polygon points="310,360 350,205 390,360" />
            <polygon points="1040,360 1085,180 1130,360" />
            <polygon points="1180,360 1235,140 1290,360" />
            <polygon points="1280,365 1330,175 1380,365" />
          </g>
        </svg>

        <!-- Parallax Mid Layer: Framing Ancient Cedar Trunks, Leaves & Vines -->
        <svg class="layer-mid" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <!-- Left giant forest tree & foliage canopy -->
          <path d="M-20,0 L74,0 Q55,340 96,900 L-20,900 Z" fill="#0B2218" />
          <g fill="#16422D" opacity="0.95">
            <circle cx="65" cy="40" r="115" />
            <circle cx="170" cy="20" r="90" />
            <circle cx="40" cy="145" r="88" />
          </g>
          <g fill="#225E40" opacity="0.72">
            <circle cx="120" cy="70" r="70" />
            <circle cx="220" cy="10" r="55" />
          </g>
          <!-- Hanging vines -->
          <path d="M160,0 Q152,110 175,210" stroke="#3B825B" stroke-width="4" fill="none" />
          <path d="M210,0 Q222,85 198,165" stroke="#52B788" stroke-width="3" fill="none" />

          <!-- Right giant forest tree & canopy -->
          <path d="M1460,0 L1366,0 Q1385,340 1344,900 L1460,900 Z" fill="#0B2218" />
          <g fill="#16422D" opacity="0.95">
            <circle cx="1375" cy="50" r="120" />
            <circle cx="1265" cy="24" r="92" />
            <circle cx="1405" cy="160" r="88" />
          </g>
          <g fill="#225E40" opacity="0.72">
            <circle cx="1310" cy="80" r="72" />
            <circle cx="1210" cy="18" r="52" />
          </g>
          <path d="M1265,0 Q1278,105 1252,195" stroke="#3B825B" stroke-width="4" fill="none" />
        </svg>

        <!-- Parallax Foreground Meadow Floor: Rolling Grass, Ferns & Blooming Anime Flowers -->
        <svg class="layer-near" viewBox="0 0 1440 240" preserveAspectRatio="none">
          <path
            fill="#123826"
            d="M0,120 Q260,72 560,115 T1120,90 L1440,115 L1440,240 L0,240 Z"
          />
          <path
            fill="#0A2418"
            d="M0,165 Q380,125 760,160 T1440,145 L1440,240 L0,240 Z"
          />

          <!-- Grass tufts & blooming wildflowers -->
          <g stroke="#2D6A4F" stroke-width="3.5" stroke-linecap="round" fill="none">
            <path d="M90,190 Q82,145 70,125" />
            <path d="M96,190 Q105,148 118,130" />
            <path d="M290,185 Q282,142 268,124" />
            <path d="M510,192 Q518,150 532,130" />
            <path d="M880,188 Q872,145 858,126" />
            <path d="M1130,186 Q1138,140 1154,122" />
            <path d="M1330,192 Q1322,145 1308,125" />
          </g>

          <!-- Cosmos & Camellia blossoms -->
          <g>
            <circle cx="70" cy="124" r="9" fill="#F9A8D4" />
            <circle cx="70" cy="124" r="3.5" fill="#FDE047" />
            <circle cx="118" cy="130" r="8" fill="#FEF08A" />
            <circle cx="118" cy="130" r="3" fill="#D97706" />
            <circle cx="268" cy="124" r="9" fill="#FFFFFF" />
            <circle cx="268" cy="124" r="3.5" fill="#F59E0B" />
            <circle cx="532" cy="130" r="9" fill="#FDA4AF" />
            <circle cx="532" cy="130" r="3.5" fill="#FEF08A" />
            <circle cx="858" cy="126" r="8.5" fill="#FEF08A" />
            <circle cx="858" cy="126" r="3" fill="#D97706" />
            <circle cx="1154" cy="122" r="9" fill="#F9A8D4" />
            <circle cx="1154" cy="122" r="3.5" fill="#FDE047" />
            <circle cx="1308" cy="125" r="8.5" fill="#FFFFFF" />
            <circle cx="1308" cy="125" r="3.5" fill="#F59E0B" />
          </g>
        </svg>
      </div>
    `;
  }
}

customElements.define("forest-scenery", ForestScenery);
