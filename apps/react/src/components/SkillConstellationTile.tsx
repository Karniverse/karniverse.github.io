import { useState } from "react";
import type { SkillsSection } from "@chameleon/content";
import { GlassCard } from "./GlassCard";
import { SkillIcon } from "./Icons";

interface SkillConstellationTileProps {
  skillsSection: SkillsSection;
}

interface SkillMapping {
  indices: number[];
  note: string;
}

const SKILL_CAPABILITY_MAP: Record<string, SkillMapping> = {
  python: {
    indices: [0, 2],
    note: "Python telemetry daemons on SBCs & automated AI/QA validation scripts."
  },
  arduino: {
    indices: [0, 1],
    note: "Microcontroller firmware for custom DIY WIFIDuck-inspired numpad & SBC hardware stats."
  },
  html: {
    indices: [1],
    note: "Embedded web config portals & lightweight hardware control dashboards."
  },
  css: {
    indices: [1],
    note: "Responsive interface styling for custom macro/numpad configuration tools."
  },
  javascript: {
    indices: [1, 2],
    note: "Interactive web payloads, hardware UI scripting & browser QA test harnesses."
  },
  reactjs: {
    indices: [2],
    note: "Modern component frontends & interactive dashboards for tech evaluation."
  },
  nodejs: {
    indices: [0, 2],
    note: "Local hardware bridge services, SBC stat relays & automation tooling."
  },
  npm: {
    indices: [2],
    note: "Package orchestration & reproducible JS/TS development pipelines."
  }
};

function getSkillMapping(skillName: string, totalBullets: number): SkillMapping {
  const mapped = SKILL_CAPABILITY_MAP[skillName.toLowerCase()];
  if (mapped) {
    return {
      indices: mapped.indices.filter((i) => i >= 0 && i < totalBullets),
      note: mapped.note
    };
  }
  return {
    indices: totalBullets > 0 ? [0] : [],
    note: `${skillName} integrated across experimental builds and systems engineering.`
  };
}

export function SkillConstellationTile({ skillsSection }: SkillConstellationTileProps) {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const activeMapping = activeSkill
    ? getSkillMapping(activeSkill, skillsSection.skills.length)
    : null;

  const handleToggleSkill = (skillName: string) => {
    setActiveSkill((prev) => (prev === skillName ? null : skillName));
  };

  return (
    <GlassCard id="skills" className="span-skills" ariaLabelledBy="skills-heading">
      <div className="skill-orbit-header">
        <div>
          <div className="tile-kicker">
            <span className="tile-kicker-bar" aria-hidden="true" />
            <span>NODE 03 // SKILL CONSTELLATION</span>
          </div>
          <h2 id="skills-heading" className="tile-title">
            {skillsSection.title}
          </h2>
        </div>

        <button
          type="button"
          className="skill-reset-btn"
          aria-pressed={activeSkill === null}
          onClick={() => setActiveSkill(null)}
        >
          {activeSkill ? "Reset Orbit" : "All Signals"}
        </button>
      </div>

      <p className="tile-subtitle">{skillsSection.subTitle}</p>

      <div
        className="skill-constellation-grid"
        role="group"
        aria-label="Interactive software skill constellation selector"
      >
        {skillsSection.softwareSkills.map((skill) => {
          const isSelected = activeSkill === skill.skillName;
          return (
            <button
              key={skill.skillName}
              type="button"
              className="skill-node-btn"
              aria-pressed={isSelected}
              onClick={() => handleToggleSkill(skill.skillName)}
            >
              <span className="skill-node-icon">
                <SkillIcon name={skill.skillName} />
              </span>
              <span>{skill.skillName}</span>
            </button>
          );
        })}
      </div>

      <ul className="capability-list">
        {skillsSection.skills.map((capability, idx) => {
          const isHighlighted = activeMapping ? activeMapping.indices.includes(idx) : false;
          const isDimmed = activeMapping ? !isHighlighted : false;
          const itemClass = [
            "capability-item",
            isHighlighted ? "is-highlighted" : "",
            isDimmed ? "is-dimmed" : ""
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <li key={capability} className={itemClass}>
              {capability}
            </li>
          );
        })}
      </ul>

      <div className="skill-telemetry-note" aria-live="polite">
        {activeMapping
          ? `[ORBIT LOCKED: ${activeSkill?.toUpperCase()}] ${activeMapping.note}`
          : "Select any orbital skill node above to trace linked engineering capabilities."}
      </div>
    </GlassCard>
  );
}
