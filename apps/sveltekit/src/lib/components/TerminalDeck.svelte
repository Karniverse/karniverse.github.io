<script lang="ts">
  import { portfolioData } from "@chameleon/content";

  interface Props {
    scanlines: boolean;
    onToggleFx: () => boolean;
  }

  interface TermLine {
    id: number;
    kind: "sys" | "cmd" | "accent" | "out" | "err";
    text: string;
  }

  let { scanlines, onToggleFx }: Props = $props();

  let inputVal = $state("");
  let history = $state<string[]>([]);
  let historyIdx = $state(-1);
  let nextId = 3;
  let outputEl: HTMLDivElement | undefined = $state();
  let inputEl: HTMLInputElement | undefined = $state();

  let lines = $state<TermLine[]>([
    {
      id: 0,
      kind: "sys",
      text: "NIGHTRUNNER SHELL // SVELTE 5 INTERACTIVE CLI"
    },
    {
      id: 1,
      kind: "accent",
      text: "Click any command chip or type 'help' to query portfolio telemetry."
    }
  ]);

  const QUICK_CMDS = ["help", "whoami", "skills", "exp", "projects", "edu", "contact", "fx", "clear"];

  function pushLines(entries: Array<{ kind: TermLine["kind"]; text: string }>) {
    lines = [...lines, ...entries.map((e) => ({ id: nextId++, ...e }))];
  }

  function runCommand(raw: string) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    history = [trimmed, ...history].slice(0, 25);
    historyIdx = -1;
    pushLines([{ kind: "cmd", text: `kar@nightrunner:~$ ${trimmed}` }]);

    const cmd = trimmed.toLowerCase().split(/\s+/)[0];

    switch (cmd) {
      case "help":
        pushLines([
          { kind: "accent", text: "COMMANDS:" },
          { kind: "out", text: "  whoami   - Identity & profile summary" },
          { kind: "out", text: "  skills   - Toolset & benchmark scores" },
          { kind: "out", text: "  exp      - Career mission logs" },
          { kind: "out", text: "  projects - Featured builds & repos" },
          { kind: "out", text: "  edu      - Academic credentials" },
          { kind: "out", text: "  contact  - Email & social endpoints" },
          { kind: "out", text: "  fx       - Toggle subtle CRT scanlines" },
          { kind: "out", text: "  clear    - Reset terminal buffer" }
        ]);
        break;

      case "whoami":
        pushLines([
          { kind: "accent", text: `${portfolioData.greeting.username} // ${portfolioData.greeting.title}` },
          { kind: "out", text: portfolioData.greeting.subTitle }
        ]);
        break;

      case "skills": {
        const list = portfolioData.skillsSection.softwareSkills.map((s) => s.skillName).join(" • ");
        pushLines([
          { kind: "accent", text: portfolioData.skillsSection.subTitle },
          { kind: "out", text: `Stack: ${list}` },
          ...portfolioData.techStack.experience.map((t) => ({
            kind: "out" as const,
            text: `  [${t.progressPercentage.padStart(3, " ")}] ${t.Stack}`
          }))
        ]);
        break;
      }

      case "exp":
        pushLines(
          portfolioData.workExperiences.experience.map((w) => ({
            kind: "out" as const,
            text: `• ${w.role} @ ${w.company} (${w.date})`
          }))
        );
        break;

      case "projects":
        pushLines(
          portfolioData.bigProjects.projects.map((p) => ({
            kind: "out" as const,
            text: `• ${p.projectName} — ${p.footerLink?.[0]?.url ?? "Featured Build"}`
          }))
        );
        break;

      case "edu":
        pushLines(
          portfolioData.educationInfo.schools.map((s) => ({
            kind: "out" as const,
            text: `• ${s.subHeader} — ${s.schoolName} (${s.duration})`
          }))
        );
        break;

      case "contact":
        pushLines([
          { kind: "accent", text: `Email: ${portfolioData.contactInfo.email_address}` },
          {
            kind: "out",
            text: `Endpoints: ${portfolioData.socialList.map((s) => s.label).join(", ")}`
          }
        ]);
        break;

      case "fx":
      case "scanlines": {
        const next = onToggleFx();
        pushLines([{ kind: "sys", text: `CRT scanlines ${next ? "ENABLED" : "DISABLED"}.` }]);
        break;
      }

      case "clear":
        lines = [];
        break;

      default:
        pushLines([{ kind: "err", text: `Unknown command '${cmd}'. Type 'help'.` }]);
    }

    inputVal = "";
    queueMicrotask(() => {
      if (outputEl) outputEl.scrollTop = outputEl.scrollHeight;
    });
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(inputVal);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        historyIdx = Math.min(historyIdx + 1, history.length - 1);
        inputVal = history[historyIdx];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx -= 1;
        inputVal = history[historyIdx];
      } else {
        historyIdx = -1;
        inputVal = "";
      }
    }
  }
</script>

<div class="cyber-panel cyber-panel-cyan terminal-deck">
  <div class="term-top">
    <div class="term-dots" aria-hidden="true">
      <span class="dot dot-r"></span>
      <span class="dot dot-y"></span>
      <span class="dot dot-c"></span>
      <span class="term-title">TERMINAL.SH // INTERACTIVE QUERY</span>
    </div>
    <span class="term-status">STATUS: {scanlines ? "CRT_ON" : "HD_CLEAN"}</span>
  </div>

  <div class="chip-row" role="group" aria-label="Quick terminal commands">
    {#each QUICK_CMDS as cmd (cmd)}
      <button
        type="button"
        class="cmd-chip"
        onclick={() => {
          runCommand(cmd);
          inputEl?.focus();
        }}
      >
        $ {cmd}
      </button>
    {/each}
  </div>

  <div class="term-output" bind:this={outputEl} role="log" aria-live="polite">
    {#each lines as line (line.id)}
      <div class="term-line kind-{line.kind}">{line.text}</div>
    {/each}
  </div>

  <div class="term-prompt">
    <label for="nightrunner-cli" class="prompt-label">kar@nightrunner:~$</label>
    <input
      id="nightrunner-cli"
      bind:this={inputEl}
      bind:value={inputVal}
      onkeydown={onKeyDown}
      type="text"
      class="prompt-input"
      placeholder="Type a command (whoami, skills, exp, help)..."
      autocomplete="off"
      spellcheck="false"
    />
    <button type="button" class="btn-cyber btn-cyber-primary run-btn" onclick={() => runCommand(inputVal)}>
      EXEC
    </button>
  </div>
</div>

<style>
  .terminal-deck {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .term-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .term-dots {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }

  .dot-r { background: var(--cyber-magenta); }
  .dot-y { background: var(--cyber-yellow); }
  .dot-c { background: var(--cyber-cyan); }

  .term-title {
    margin-left: 6px;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--text-primary);
    letter-spacing: 0.08em;
  }

  .term-status {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--cyber-cyan);
    padding: 3px 9px;
    border: 1px solid var(--border-cyan);
    background: rgba(5, 217, 232, 0.08);
  }

  .chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .cmd-chip {
    border: 1px solid rgba(148, 163, 184, 0.28);
    background: rgba(7, 8, 15, 0.85);
    color: var(--cyber-cyan);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 600;
    padding: 6px 11px;
    cursor: pointer;
    transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease;
  }

  .cmd-chip:hover {
    border-color: var(--cyber-yellow);
    color: var(--cyber-yellow);
    background: rgba(252, 238, 10, 0.08);
  }

  .term-output {
    background: var(--bg-inset);
    border: 1px solid rgba(5, 217, 232, 0.22);
    padding: 16px;
    min-height: 200px;
    max-height: 310px;
    overflow-y: auto;
    font-family: var(--font-mono);
    font-size: 0.86rem;
    line-height: 1.6;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .term-line {
    white-space: pre-wrap;
    word-break: break-word;
  }

  .kind-sys { color: var(--cyber-cyan); }
  .kind-cmd { color: var(--cyber-yellow); font-weight: 700; }
  .kind-accent { color: #ffffff; font-weight: 700; }
  .kind-out { color: var(--text-body); }
  .kind-err { color: var(--cyber-magenta); }

  .term-prompt {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    background: var(--bg-inset);
    border: 1px solid var(--border-subtle);
    padding: 8px 10px;
  }

  .prompt-label {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--cyber-yellow);
  }

  .prompt-input {
    flex: 1 1 200px;
    min-width: 0;
    border: 0;
    background: transparent;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-size: 0.9rem;
    padding: 6px 4px;
    outline: none;
  }

  .prompt-input::placeholder {
    color: var(--text-muted);
  }

  .run-btn {
    min-height: 38px;
    padding: 8px 16px;
  }
</style>
