import type { EducationInfo } from "@chameleon/content";
import { resolveSharedAsset } from "@chameleon/content";
import { GlassCard } from "./GlassCard";

interface EducationTileProps {
  educationInfo: EducationInfo;
  buildBase: string;
}

function extractCgpaHighlight(bullets: string[]): string | null {
  for (const b of bullets) {
    const match = b.match(/CGPA\s*\d+(\.\d+)?/i);
    if (match) return match[0].toUpperCase();
  }
  return null;
}

export function EducationTile({ educationInfo, buildBase }: EducationTileProps) {
  return (
    <GlassCard id="education" className="span-edu" ariaLabelledBy="education-heading">
      <div className="tile-kicker">
        <span className="tile-kicker-bar" aria-hidden="true" />
        <span>NODE 02 // ACADEMIC ORIGIN</span>
      </div>
      <h2 id="education-heading" className="tile-title">
        Education Node
      </h2>

      {educationInfo.schools.map((school) => {
        const cgpaBadge = extractCgpaHighlight(school.descBullets);
        return (
          <div key={school.schoolName} className="edu-card-body">
            <div className="edu-header">
              <div className="edu-logo-frame">
                <img
                  src={resolveSharedAsset(school.logo, buildBase)}
                  alt={`${school.schoolName} emblem`}
                  className="edu-logo-img"
                  loading="lazy"
                />
              </div>
              <div>
                <h3 className="edu-school-name">{school.schoolName}</h3>
                <p className="edu-degree">{school.subHeader}</p>
              </div>
            </div>

            <div className="edu-meta-row">
              <span className="hud-chip">{school.duration}</span>
              {cgpaBadge && <span className="hud-chip hud-chip-highlight">{cgpaBadge}</span>}
            </div>

            <p className="edu-desc">{school.desc}</p>

            {school.descBullets.length > 0 && (
              <ul className="edu-bullets">
                {school.descBullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </GlassCard>
  );
}
