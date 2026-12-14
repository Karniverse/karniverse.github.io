import { useEffect, useRef, useState } from "react";
import type { WorkExperienceEntry, WorkExperiencesSection } from "@chameleon/content";
import { resolveSharedAsset } from "@chameleon/content";
import { GlassCard } from "./GlassCard";
import { CloseIcon } from "./Icons";

interface CareerGridProps {
  workExperiences: WorkExperiencesSection;
  buildBase: string;
}

export function CareerGrid({ workExperiences, buildBase }: CareerGridProps) {
  const [selectedJob, setSelectedJob] = useState<WorkExperienceEntry | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedJob) return;

    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedJob(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedJob]);

  return (
    <section id="missions" className="span-work" aria-labelledby="missions-heading">
      <div style={{ marginBottom: "16px", paddingLeft: "4px" }}>
        <div className="tile-kicker">
          <span className="tile-kicker-bar" aria-hidden="true" />
          <span>NODE 05 // MISSION ARCHIVE</span>
        </div>
        <h2 id="missions-heading" className="tile-title" style={{ marginBottom: "4px" }}>
          Work Experiences
        </h2>
        <p className="tile-subtitle" style={{ marginBottom: 0 }}>
          Click any 3D orbital mission card to inspect full operational telemetry logs.
        </p>
      </div>

      <div className="work-cards-grid">
        {workExperiences.experience.map((job) => {
          const logoUrl = resolveSharedAsset(job.companylogo, buildBase);
          return (
            <GlassCard key={`${job.company}-${job.role}`} as="article" tilt3D>
              <button
                type="button"
                className="work-card-btn"
                style={{ background: "transparent", border: 0, padding: 0 }}
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setSelectedJob(job);
                }}
                aria-label={`Inspect mission log for ${job.role} at ${job.company}`}
              >
                <div>
                  <div className="work-card-top">
                    <div className="work-logo-frame">
                      <img
                        src={logoUrl}
                        alt={`${job.company} logo`}
                        className="work-logo-img"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h3 className="work-role">{job.role}</h3>
                      <p className="work-company">{job.company}</p>
                      <span className="work-date">{job.date}</span>
                    </div>
                  </div>
                  <p className="work-desc" style={{ marginTop: "14px" }}>
                    {job.desc}
                  </p>
                </div>

                <div className="work-inspect-cta">
                  <span>Inspect Telemetry Log</span>
                  <span aria-hidden="true">→</span>
                </div>
              </button>
            </GlassCard>
          );
        })}
      </div>

      {selectedJob && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedJob(null);
            }
          }}
        >
          <div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-job-title"
          >
            <div className="modal-header">
              <div className="work-card-top">
                <div className="work-logo-frame">
                  <img
                    src={resolveSharedAsset(selectedJob.companylogo, buildBase)}
                    alt={`${selectedJob.company} logo`}
                    className="work-logo-img"
                  />
                </div>
                <div>
                  <div className="tile-kicker" style={{ marginBottom: "6px" }}>
                    <span className="tile-kicker-bar" aria-hidden="true" />
                    <span>MISSION LOG // VERIFIED</span>
                  </div>
                  <h3 id="modal-job-title" className="work-role" style={{ fontSize: "1.25rem" }}>
                    {selectedJob.role}
                  </h3>
                  <p className="work-company">{selectedJob.company}</p>
                  <span className="work-date">{selectedJob.date}</span>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedJob(null)}
                aria-label="Close mission log modal"
              >
                <CloseIcon />
              </button>
            </div>

            <p className="work-desc" style={{ fontSize: "0.98rem" }}>
              {selectedJob.desc}
            </p>

            {selectedJob.descBullets.length > 0 && (
              <ul className="modal-bullets">
                {selectedJob.descBullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
