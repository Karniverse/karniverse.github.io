"use client";

import { useMemo, useState } from "react";
import {
  classifyProficiency,
  getSkillSpecMeta,
  portfolioData,
  type TelemetryCategory,
} from "@/lib/content";
import { SkillGlyph } from "./SkillGlyph";

type SortMode = "default" | "desc" | "alpha";

const CATEGORY_TABS: { id: TelemetryCategory; label: string }[] = [
  { id: "ALL", label: "ALL SYSTEMS" },
  { id: "HARDWARE", label: "HARDWARE & MECH" },
  { id: "SYSTEMS", label: "SYSTEMS & OPS" },
  { id: "WEB_MEDIA", label: "WEB & MEDIA" },
];

export function TelemetryWorkbench() {
  const { techStack, skillsSection } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<TelemetryCategory>("ALL");
  const [sortMode, setSortMode] = useState<SortMode>("default");
  const [selectedSkillIdx, setSelectedSkillIdx] = useState<number>(0);

  const enrichedBars = useMemo(
    () =>
      techStack.experience.map((item, idx) => classifyProficiency(item, idx)),
    [techStack.experience]
  );

  const filteredBars = useMemo(() => {
    const base =
      activeCategory === "ALL"
        ? enrichedBars
        : enrichedBars.filter((item) => item.category === activeCategory);

    if (sortMode === "desc") {
      return [...base].sort((a, b) => b.numericValue - a.numericValue);
    }
    if (sortMode === "alpha") {
      return [...base].sort((a, b) => a.Stack.localeCompare(b.Stack));
    }
    return base;
  }, [enrichedBars, activeCategory, sortMode]);

  const stats = useMemo(() => {
    if (filteredBars.length === 0) {
      return { avg: 0, peak: 0, count: 0 };
    }
    const total = filteredBars.reduce((sum, bar) => sum + bar.numericValue, 0);
    const peak = Math.max(...filteredBars.map((bar) => bar.numericValue));
    return {
      avg: Math.round(total / filteredBars.length),
      peak,
      count: filteredBars.length,
    };
  }, [filteredBars]);

  const activeSkill =
    skillsSection.softwareSkills[selectedSkillIdx] ??
    skillsSection.softwareSkills[0];
  const activeSkillMeta = activeSkill
    ? getSkillSpecMeta(activeSkill, selectedSkillIdx)
    : null;

  return (
    <div>
      {techStack.viewSkillBars && (
        <section aria-labelledby="telemetry-gauge-heading">
          <h2 id="telemetry-gauge-heading" className="sr-only">
            Proficiency Calibration Gauges
          </h2>
          <div className="telemetry-summary-strip">
            <div className="telemetry-stat">
              <div className="telemetry-stat-label">ACTIVE CALIBRATIONS</div>
              <div className="telemetry-stat-value">
                {String(stats.count).padStart(2, "0")}
              </div>
            </div>
            <div className="telemetry-stat">
              <div className="telemetry-stat-label">MEAN PROFICIENCY INDEX</div>
              <div className="telemetry-stat-value">{stats.avg}%</div>
            </div>
            <div className="telemetry-stat">
              <div className="telemetry-stat-label">PEAK BENCHMARK</div>
              <div className="telemetry-stat-value">{stats.peak}%</div>
            </div>
          </div>

          <div className="telemetry-toolbar">
            <div
              className="filter-group"
              role="group"
              aria-label="Filter telemetry by discipline"
            >
              {CATEGORY_TABS.map((tab) => {
                const count =
                  tab.id === "ALL"
                    ? enrichedBars.length
                    : enrichedBars.filter((b) => b.category === tab.id).length;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={activeCategory === tab.id}
                    onClick={() => setActiveCategory(tab.id)}
                  >
                    {tab.label} ({String(count).padStart(2, "0")})
                  </button>
                );
              })}
            </div>

            <div
              className="filter-group"
              role="group"
              aria-label="Sort calibration rows"
            >
              <button
                type="button"
                className="filter-btn"
                aria-pressed={sortMode === "default"}
                onClick={() => setSortMode("default")}
              >
                ORDER: SHEET
              </button>
              <button
                type="button"
                className="filter-btn"
                aria-pressed={sortMode === "desc"}
                onClick={() => setSortMode("desc")}
              >
                SORT: HIGHEST
              </button>
              <button
                type="button"
                className="filter-btn"
                aria-pressed={sortMode === "alpha"}
                onClick={() => setSortMode("alpha")}
              >
                SORT: A-Z
              </button>
            </div>
          </div>

          <div className="spec-table-wrap">
            <div className="spec-row spec-row-head" aria-hidden="true">
              <span>SPEC ID</span>
              <span>DOMAIN</span>
              <span>DISCIPLINE / STACK</span>
              <span>VERNIER GAUGE</span>
              <span style={{ textAlign: "right" }}>INDEX</span>
            </div>

            {filteredBars.map((bar) => (
              <div key={bar.code} className="spec-row">
                <span className="spec-code">{bar.code}</span>
                <span className="spec-domain">{bar.categoryLabel}</span>
                <span className="gauge-name">{bar.Stack}</span>
                <div className="spec-gauge-cell">
                  <div
                    className="swiss-gauge-track"
                    role="progressbar"
                    aria-label={bar.Stack}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={bar.numericValue}
                  >
                    <div
                      className="swiss-gauge-fill"
                      style={{ width: `${bar.numericValue}%` }}
                    />
                    <div className="swiss-gauge-ticks" aria-hidden="true" />
                  </div>
                </div>
                <span className="spec-pct">{bar.progressPercentage}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {skillsSection.display && (
        <section
          aria-labelledby="tool-matrix-heading"
          style={{ padding: "28px 0", borderBottom: "1px solid var(--rule-heavy)" }}
        >
          <div className="section-kicker">
            <span>SOFTWARE &amp; HARDWARE MATRIX</span>
            <span className="kicker-accent">
              SELECT TOOL TO INSPECT SPEC
            </span>
          </div>
          <h2
            id="tool-matrix-heading"
            className="editorial-h2"
            style={{ marginTop: "14px" }}
          >
            {skillsSection.title} — Field Tooling
          </h2>
          <p className="col-subtitle">{skillsSection.subTitle}</p>

          <div
            className="interactive-tools-grid"
            role="group"
            aria-label="Inspect tooling specifications"
          >
            {skillsSection.softwareSkills.map((skill, idx) => {
              const meta = getSkillSpecMeta(skill, idx);
              return (
                <button
                  key={`${skill.skillName}-${idx}`}
                  type="button"
                  className="tool-tile-btn"
                  aria-pressed={selectedSkillIdx === idx}
                  onClick={() => setSelectedSkillIdx(idx)}
                >
                  <span className="tool-tile-code">{meta.code}</span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                    }}
                  >
                    <SkillGlyph
                      skillName={skill.skillName}
                      style={{ width: "18px", height: "18px" }}
                    />
                    {skill.skillName}
                  </span>
                </button>
              );
            })}
          </div>

          {activeSkill && activeSkillMeta && (
            <div className="tool-inspector-box" aria-live="polite">
              <div>
                <div className="brief-date">
                  {activeSkillMeta.code} // {activeSkillMeta.discipline}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.65rem",
                    lineHeight: 1.1,
                    marginTop: "2px",
                  }}
                >
                  {activeSkill.skillName}
                </div>
              </div>
              <p
                style={{
                  margin: 0,
                  maxWidth: "56ch",
                  fontSize: "0.94rem",
                  color: "var(--ink)",
                }}
              >
                {activeSkillMeta.usage}
              </p>
            </div>
          )}

          <ul className="dispatch-list" style={{ marginTop: "22px" }}>
            {skillsSection.skills.map((line, idx) => (
              <li key={idx} className="dispatch-list-item">
                <span className="dispatch-num">
                  CAP-{String(idx + 1).padStart(2, "0")}
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
