import type { BigProjectsSection } from "@chameleon/content";
import { resolveSharedAsset } from "@chameleon/content";
import { GlassCard } from "./GlassCard";

interface ProjectsGridProps {
  bigProjects: BigProjectsSection;
  buildBase: string;
}

export function ProjectsGrid({ bigProjects, buildBase }: ProjectsGridProps) {
  return (
    <section id="projects" className="span-work" aria-labelledby="projects-heading">
      <div style={{ marginBottom: "16px", paddingLeft: "4px" }}>
        <div className="tile-kicker">
          <span className="tile-kicker-bar" aria-hidden="true" />
          <span>NODE 06 // SHIPPED ORBITAL BUILDS</span>
        </div>
        <h2 id="projects-heading" className="tile-title" style={{ marginBottom: "4px" }}>
          {bigProjects.title}
        </h2>
        <p className="tile-subtitle" style={{ marginBottom: 0 }}>
          {bigProjects.subtitle}
        </p>
      </div>

      <div className="projects-cards-grid">
        {bigProjects.projects.map((proj, idx) => {
          const imgUrl = resolveSharedAsset(proj.image, buildBase);
          return (
            <GlassCard key={proj.projectName} as="article" tilt3D>
              <div className="project-card-inner">
                <div>
                  <div className="work-card-top">
                    <div className="work-logo-frame">
                      <img
                        src={imgUrl}
                        alt={`${proj.projectName} emblem`}
                        className="work-logo-img"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <span className="work-date">PRJ-0{idx + 1}</span>
                      <h3 className="work-role" style={{ marginTop: "6px" }}>
                        {proj.projectName}
                      </h3>
                    </div>
                  </div>
                  <p className="work-desc" style={{ marginTop: "14px" }}>
                    {proj.projectDesc}
                  </p>
                </div>

                {proj.footerLink && proj.footerLink.length > 0 && (
                  <div className="project-links-row">
                    {proj.footerLink.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost-hud project-link-pill"
                      >
                        <span>{link.name}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
