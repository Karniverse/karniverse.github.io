import { portfolioData } from "@/lib/content";
import { SkillGlyph } from "./SkillGlyph";

export function SkillTicker() {
  const { skillsSection } = portfolioData;
  if (!skillsSection.display || skillsSection.softwareSkills.length === 0) {
    return null;
  }

  const items = skillsSection.softwareSkills;

  return (
    <section
      className="ticker-band"
      aria-label="Technical Tooling Ticker"
    >
      <div className="ticker-viewport">
        <div className="ticker-label">STACK WIRE //</div>
        <div className="ticker-track-wrap">
          <div className="ticker-track">
            <div className="ticker-group">
              {items.map((skill, idx) => (
                <span key={`a-${skill.skillName}-${idx}`} className="ticker-item">
                  <SkillGlyph
                    skillName={skill.skillName}
                    className="ticker-glyph"
                  />
                  <span>{skill.skillName}</span>
                </span>
              ))}
            </div>
            <div className="ticker-group" aria-hidden="true">
              {items.map((skill, idx) => (
                <span key={`b-${skill.skillName}-${idx}`} className="ticker-item">
                  <SkillGlyph
                    skillName={skill.skillName}
                    className="ticker-glyph"
                  />
                  <span>{skill.skillName}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
