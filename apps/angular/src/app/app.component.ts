import { Component, computed, effect, signal } from "@angular/core";
import { normalizeBase, portfolioData, resolveSharedAsset } from "@chameleon/content";
import { NatureCanvasComponent, type SkyMood } from "./nature-canvas.component";
import { SceneryBackdropComponent } from "./scenery-backdrop.component";

interface MoodOption {
  id: SkyMood;
  label: string;
  jp: string;
}

@Component({
  selector: "app-root",
  standalone: true,
  imports: [NatureCanvasComponent, SceneryBackdropComponent],
  template: `
    <app-scenery-backdrop [mood]="mood()" />
    <app-nature-canvas [mood]="mood()" [gustTick]="gustTick()" />

    <a href="#story" class="skip-link">Skip to Story</a>

    <header class="sky-nav">
      <div class="sky-nav-inner">
        <a href="#story" class="brand-seal">
          <span class="blossom-dot" aria-hidden="true">✿</span>
          <span class="brand-title">KOMOREBI</span>
          <span class="brand-fw">// ANGULAR 19</span>
        </a>

        <nav class="chapter-links" aria-label="Chapters">
          <a href="#story" class="chap-link">I. Story</a>
          <a href="#craft" class="chap-link">II. Craft</a>
          <a href="#journey" class="chap-link">III. Journey</a>
          @if (data.bigProjects.display && data.bigProjects.projects.length > 0) {
            <a href="#projects" class="chap-link">IV. Projects</a>
          }
          <a href="#letters" class="chap-link">{{ data.bigProjects.display && data.bigProjects.projects.length > 0 ? "V." : "IV." }} Letters</a>
        </nav>

        <div class="sky-controls" role="group" aria-label="Time of day sky selector">
          @for (opt of moods; track opt.id) {
            <button
              type="button"
              class="mood-btn"
              [class.is-active]="mood() === opt.id"
              [attr.aria-pressed]="mood() === opt.id"
              (click)="setMood(opt.id)"
            >
              {{ opt.label }}
            </button>
          }
          <button
            type="button"
            class="mood-btn gust-btn"
            title="Send a gentle breeze through the sky"
            (click)="sendBreeze()"
          >
            🌬 Breeze
          </button>
        </div>
      </div>
    </header>

    <main class="horizon-shell">
      <!-- CHAPTER I: HERO -->
      @if (data.greeting.displayGreeting) {
        <section id="story" class="hero-chapter" aria-labelledby="hero-title">
          <div class="hero-prose">
            <div class="hero-badge-row">
              <span class="season-stamp">木漏れ日 • {{ activeMoodMeta().jp }}</span>
              <span class="traveler-tag">
                {{ data.greeting.username }} • {{ data.isHireable ? "Open to Journeys" : "Maker & Problem Solver" }}
              </span>
            </div>

            <h1 id="hero-title" class="hero-heading">{{ data.greeting.title }}</h1>

            <p class="hero-subtitle">{{ data.greeting.subTitle }}</p>

            <div class="hero-cta-row">
              <a href="#journey" class="washi-btn washi-btn-primary">Open Field Journal →</a>
              <a href="#letters" class="washi-btn">Send a Letter</a>
              <button type="button" class="washi-btn" (click)="sendBreeze()">
                Stir Petals
              </button>
            </div>
          </div>

          <aside class="washi-card weather-card" aria-label="Traveler Summary">
            <div class="card-kicker">
              <span>TRAVELER LOG</span>
              <span>ANGULAR 19 SIGNALS</span>
            </div>

            <div class="stat-grid">
              <div class="stat-tile">
                <span class="stat-num">{{ padded(data.workExperiences.experience.length) }}</span>
                <span class="stat-lbl">Field Chapters</span>
              </div>
              <div class="stat-tile">
                <span class="stat-num">{{ padded(data.techStack.experience.length) }}</span>
                <span class="stat-lbl">Craft Elements</span>
              </div>
              <div class="stat-tile">
                <span class="stat-num">{{ padded(data.skillsSection.softwareSkills.length) }}</span>
                <span class="stat-lbl">Tools Carried</span>
              </div>
              <div class="stat-tile">
                <span class="stat-num stat-accent">8.2</span>
                <span class="stat-lbl">Anna Univ CGPA</span>
              </div>
            </div>

            @if (data.socialMediaLinks.display) {
              <div class="quick-lanterns">
                @for (item of data.socialList.slice(0, 4); track item.id) {
                  <a
                    [href]="item.url"
                    [attr.target]="item.url.startsWith('mailto:') ? null : '_blank'"
                    [attr.rel]="item.url.startsWith('mailto:') ? null : 'noopener noreferrer'"
                    class="quick-lantern"
                  >
                    <span>{{ item.label }}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                }
              </div>
            }
          </aside>
        </section>
      }

      <!-- CHAPTER II: CRAFT & ELEMENTAL RESONANCE -->
      @if (data.skillsSection.display || data.techStack.viewSkillBars) {
        <section id="craft" class="chapter-block" aria-labelledby="craft-title">
          <div class="chapter-header">
            <div>
              <span class="chapter-kicker">CHAPTER II // BOTANICAL &amp; HARDWARE CRAFT</span>
              <h2 id="craft-title" class="chapter-title">{{ data.skillsSection.title }} &amp; Resonance</h2>
            </div>
            <p class="chapter-sub">{{ data.skillsSection.subTitle }}</p>
          </div>

          <div class="craft-grid">
            @if (data.skillsSection.display) {
              <div class="washi-card">
                <h3 class="sub-heading">Field Notes</h3>
                <ul class="field-notes">
                  @for (note of data.skillsSection.skills; track note) {
                    <li class="field-note-item">{{ note }}</li>
                  }
                </ul>

                <h3 class="sub-heading" style="margin-top: 24px">Carried Totems</h3>
                <div class="totem-grid">
                  @for (skill of data.skillsSection.softwareSkills; track skill.skillName) {
                    <button
                      type="button"
                      class="totem-chip"
                      [class.is-picked]="selectedSkill() === skill.skillName"
                      (click)="toggleSkill(skill.skillName)"
                    >
                      <span class="totem-leaf" aria-hidden="true">✦</span>
                      <span>{{ skill.skillName }}</span>
                    </button>
                  }
                </div>
                <p class="totem-caption" aria-live="polite">
                  {{
                    selectedSkill()
                      ? "Selected Totem: " + selectedSkill() + " — Active craft tool in Karmukil's kit."
                      : "Tap any totem above to highlight a tool in the journal."
                  }}
                </p>
              </div>
            }

            @if (data.techStack.viewSkillBars) {
              <div class="washi-card">
                <h3 class="sub-heading">Elemental Resonance</h3>
                <div class="bamboo-list">
                  @for (bar of data.techStack.experience; track bar.Stack) {
                    <div class="bamboo-item">
                      <div class="bamboo-meta">
                        <span class="bamboo-label">{{ bar.Stack }}</span>
                        <span class="bamboo-pct">{{ bar.progressPercentage }}</span>
                      </div>
                      <div
                        class="bamboo-track"
                        role="progressbar"
                        [attr.aria-label]="bar.Stack"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        [attr.aria-valuenow]="bar.numericValue"
                      >
                        <div class="bamboo-fill" [style.width.%]="bar.numericValue"></div>
                      </div>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </section>
      }

      <!-- CHAPTER III: FIELD JOURNAL (WORK & EDUCATION) -->
      @if (data.workExperiences.display || data.educationInfo.display) {
        <section id="journey" class="chapter-block" aria-labelledby="journey-title">
          <div class="chapter-header">
            <div>
              <span class="chapter-kicker">CHAPTER III // CHRONICLES &amp; ROOTS</span>
              <h2 id="journey-title" class="chapter-title">Field Journal</h2>
            </div>

            <div class="journal-tabs" role="group" aria-label="Filter journal entries">
              <button
                type="button"
                class="j-tab"
                [class.is-active]="journalTab() === 'all'"
                (click)="journalTab.set('all')"
              >
                All Entries
              </button>
              <button
                type="button"
                class="j-tab"
                [class.is-active]="journalTab() === 'work'"
                (click)="journalTab.set('work')"
              >
                Work Logs
              </button>
              <button
                type="button"
                class="j-tab"
                [class.is-active]="journalTab() === 'edu'"
                (click)="journalTab.set('edu')"
              >
                Academic Roots
              </button>
            </div>
          </div>

          @if (showWork()) {
            <div class="journal-grid">
              @for (exp of data.workExperiences.experience; track exp.role + exp.date) {
                <article class="washi-card journal-card">
                  <div class="journal-top">
                    <div class="crest-frame">
                      <img
                        [src]="asset(exp.companylogo)"
                        [alt]="exp.company + ' logo'"
                        width="48"
                        height="48"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <span class="date-stamp">{{ exp.date }}</span>
                      <h3 class="journal-role">{{ exp.role }}</h3>
                      <p class="journal-org">{{ exp.company }}</p>
                    </div>
                  </div>
                  <p class="journal-desc">{{ exp.desc }}</p>
                  <ul class="journal-bullets">
                    @for (b of exp.descBullets; track b) {
                      <li>{{ b }}</li>
                    }
                  </ul>
                </article>
              }
            </div>
          }

          @if (showEdu()) {
            <div class="edu-wrap" [class.has-top-gap]="showWork()">
              @for (school of data.educationInfo.schools; track school.schoolName) {
                <article class="washi-card edu-card">
                  <div class="crest-frame crest-lg">
                    <img
                      [src]="asset(school.logo)"
                      [alt]="school.schoolName + ' crest'"
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                  </div>
                  <div class="edu-content">
                    <span class="date-stamp">ACADEMIC ROOTS • {{ school.duration }}</span>
                    <h3 class="journal-role">{{ school.subHeader }}</h3>
                    <p class="journal-org">{{ school.schoolName }}</p>
                    <p class="journal-desc">{{ school.desc }}</p>
                    <ul class="journal-bullets">
                      @for (b of school.descBullets; track b) {
                        <li>{{ b }}</li>
                      }
                    </ul>
                  </div>
                </article>
              }
            </div>
          }
        </section>
      }

      <!-- CHAPTER IV: FEATURED PROJECTS -->
      @if (data.bigProjects.display && data.bigProjects.projects.length > 0) {
        <section id="projects" class="chapter-block" aria-labelledby="projects-title">
          <div class="chapter-header">
            <div>
              <span class="chapter-kicker">CHAPTER IV // CRAFTED ARTIFACTS &amp; REPOSITORIES</span>
              <h2 id="projects-title" class="chapter-title">{{ data.bigProjects.title }}</h2>
            </div>
            <p class="chapter-sub">{{ data.bigProjects.subtitle }}</p>
          </div>

          <div class="projects-grid">
            @for (proj of data.bigProjects.projects; track proj.projectName; let idx = $index) {
              <article class="washi-card project-washi-card">
                <div class="journal-top">
                  <div class="crest-frame">
                    <img
                      [src]="asset(proj.image)"
                      [alt]="proj.projectName + ' emblem'"
                      width="48"
                      height="48"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <span class="date-stamp">ARTIFACT • 0{{ idx + 1 }}</span>
                    <h3 class="journal-role">{{ proj.projectName }}</h3>
                  </div>
                </div>
                <p class="journal-desc" style="flex: 1 1 auto">{{ proj.projectDesc }}</p>
                @if (proj.footerLink.length > 0) {
                  <div class="project-washi-links">
                    @for (link of proj.footerLink; track link.url) {
                      <a
                        [href]="link.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="washi-btn project-washi-btn"
                      >
                        {{ link.name }} ↗
                      </a>
                    }
                  </div>
                }
              </article>
            }
          </div>
        </section>
      }

      <!-- CHAPTER V: POSTCARD & LANTERN LINKS -->
      <section id="letters" class="chapter-block" aria-labelledby="letters-title">
        <div class="chapter-header">
          <div>
            <span class="chapter-kicker">CHAPTER {{ data.bigProjects.display && data.bigProjects.projects.length > 0 ? "V" : "IV" }} // PAPER LANTERNS &amp; POST</span>
            <h2 id="letters-title" class="chapter-title">{{ data.contactInfo.title }}</h2>
          </div>
          <p class="chapter-sub">{{ data.contactInfo.subtitle }}</p>
        </div>

        <div class="letters-grid">
          <div class="washi-card postcard">
            <div class="postcard-stamp" aria-hidden="true">AIR MAIL<br />✿ 2026</div>
            <span class="date-stamp">DIRECT POSTCARD ADDRESS</span>
            <a [href]="'mailto:' + data.contactInfo.email_address" class="postcard-email">
              {{ data.contactInfo.email_address }}
            </a>
            <div class="hero-cta-row">
              <a [href]="'mailto:' + data.contactInfo.email_address" class="washi-btn washi-btn-primary">
                Write a Letter
              </a>
              <button type="button" class="washi-btn" (click)="copyEmail()">
                {{ copiedEmail() ? "Address Copied ✓" : "Copy Email" }}
              </button>
            </div>
          </div>

          @if (data.socialMediaLinks.display) {
            <div class="washi-card">
              <h3 class="sub-heading">Lantern Endpoints ({{ data.socialList.length }})</h3>
              <div class="lantern-grid">
                @for (item of data.socialList; track item.id) {
                  <a
                    [href]="item.url"
                    [attr.target]="item.url.startsWith('mailto:') ? null : '_blank'"
                    [attr.rel]="item.url.startsWith('mailto:') ? null : 'noopener noreferrer'"
                    class="lantern-link"
                  >
                    <span class="lantern-name">{{ item.label }}</span>
                    @if (item.handle) {
                      <span class="lantern-handle">{{ item.handle }}</span>
                    }
                  </a>
                }
              </div>
            </div>
          }
        </div>
      </section>
    </main>
  `,
  styleUrl: "./app.component.css"
})
export class AppComponent {
  readonly data = portfolioData;
  readonly mood = signal<SkyMood>("golden");
  readonly gustTick = signal(0);
  readonly selectedSkill = signal<string | null>(null);
  readonly journalTab = signal<"all" | "work" | "edu">("all");
  readonly copiedEmail = signal(false);

  readonly moods: MoodOption[] = [
    { id: "dawn", label: "Dawn", jp: "あさぼらけ" },
    { id: "noon", label: "Noon", jp: "みどり風" },
    { id: "golden", label: "Golden", jp: "たそがれ" },
    { id: "night", label: "Night", jp: "ほたる星" }
  ];

  readonly activeMoodMeta = computed(
    () => this.moods.find((m) => m.id === this.mood()) ?? this.moods[2]
  );

  readonly showWork = computed(
    () =>
      this.data.workExperiences.display &&
      (this.journalTab() === "all" || this.journalTab() === "work")
  );

  readonly showEdu = computed(
    () =>
      this.data.educationInfo.display &&
      (this.journalTab() === "all" || this.journalTab() === "edu")
  );

  private readonly buildBase: string;

  constructor() {
    let base = "/";
    if (typeof document !== "undefined") {
      const href = document.querySelector("base")?.getAttribute("href");
      if (href) {
        base = normalizeBase(href.replace(/\/angular\/?$/, "/"));
      }
    }
    this.buildBase = base;

    effect(() => {
      const m = this.mood();
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-sky", m);
      }
    });
  }

  setMood(next: SkyMood): void {
    this.mood.set(next);
  }

  sendBreeze(): void {
    this.gustTick.update((n) => n + 1);
  }

  toggleSkill(name: string): void {
    this.selectedSkill.update((cur) => (cur === name ? null : name));
  }

  padded(n: number): string {
    return String(n).padStart(2, "0");
  }

  asset(filename: string): string {
    return resolveSharedAsset(filename, this.buildBase);
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.data.contactInfo.email_address);
      this.copiedEmail.set(true);
      setTimeout(() => this.copiedEmail.set(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }
}
