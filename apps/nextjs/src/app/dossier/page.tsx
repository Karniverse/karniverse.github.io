import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { getSharedAssetSrc, portfolioData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Career & Academic Dossier",
  description:
    "Full chronological work experiences and academic dossier for Karmukil.",
};

export default function DossierPage() {
  const { workExperiences, educationInfo, contactInfo } = portfolioData;

  return (
    <div className="broadsheet-shell">
      <section className="dossier-header-band">
        <div className="section-kicker">
          <span>SECTION B // BROADSHEET FEATURE</span>
          <span className="kicker-accent">CAREER &amp; ACADEMIC DOSSIER</span>
        </div>
        <h1 className="editorial-h1" style={{ marginTop: "16px" }}>
          Career &amp; Academic Dossier
        </h1>
        <p className="dropcap-copy" style={{ marginTop: "12px" }}>
          Archival field dispatches documenting playtesting, generative AI
          production, offshore operations leadership, and mechanical engineering
          training at Anna University.
        </p>
      </section>

      {workExperiences.display && (
        <section aria-labelledby="work-archive-heading">
          <div
            className="section-kicker"
            style={{ borderTop: "none", paddingTop: "18px" }}
          >
            <span id="work-archive-heading">WORK EXPERIENCE DISPATCHES</span>
            <span>
              {String(workExperiences.experience.length).padStart(2, "0")} RECORDS
            </span>
          </div>

          {workExperiences.experience.map((entry, idx) => (
            <article
              key={`${entry.role}-${idx}`}
              className="dossier-spread"
            >
              <figure className="halftone-frame" style={{ margin: 0 }}>
                <div className="halftone-plate">
                  <img
                    src={getSharedAssetSrc(entry.companylogo)}
                    alt={`${entry.company} emblem`}
                    className="halftone-img"
                    width={220}
                    height={165}
                  />
                </div>
                <figcaption className="halftone-caption">
                  <span>FIG. {String(idx + 1).padStart(2, "0")}</span>
                  <span>HALFTONE PLATE</span>
                </figcaption>
              </figure>

              <div>
                <div className="dossier-meta-row">
                  <span className="dossier-tag">
                    DISPATCH {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="kicker-accent">{entry.date}</span>
                  <span aria-hidden="true">/</span>
                  <span>ORG: {entry.company.toUpperCase()}</span>
                </div>

                <h2 className="editorial-h2">{entry.role}</h2>

                <p className="dropcap-copy" style={{ marginTop: "12px" }}>
                  {entry.desc}
                </p>

                {entry.descBullets.length > 0 && (
                  <ul className="dossier-bullets">
                    {entry.descBullets.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        <span className="dossier-bullet-mark">
                          &rsaquo;
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </section>
      )}

      {educationInfo.display && (
        <section aria-labelledby="academic-archive-heading">
          <div
            className="section-kicker"
            style={{ borderTop: "none", paddingTop: "18px" }}
          >
            <span id="academic-archive-heading">ACADEMIC MONOGRAPH</span>
            <span>
              {String(educationInfo.schools.length).padStart(2, "0")} INSTITUTION
            </span>
          </div>

          {educationInfo.schools.map((school, idx) => (
            <article
              key={`${school.schoolName}-${idx}`}
              className="dossier-spread"
            >
              <figure className="halftone-frame" style={{ margin: 0 }}>
                <div className="halftone-plate">
                  <img
                    src={getSharedAssetSrc(school.logo)}
                    alt={`${school.schoolName} crest`}
                    className="halftone-img"
                    width={220}
                    height={165}
                  />
                </div>
                <figcaption className="halftone-caption">
                  <span>ACAD. 0{idx + 1}</span>
                  <span>{school.duration}</span>
                </figcaption>
              </figure>

              <div>
                <div className="dossier-meta-row">
                  <span className="dossier-tag">DEGREE RECORD</span>
                  <span className="kicker-accent">{school.duration}</span>
                  <span aria-hidden="true">/</span>
                  <span>{school.schoolName.toUpperCase()}</span>
                </div>

                <h2 className="editorial-h2">{school.subHeader}</h2>

                <p className="dropcap-copy" style={{ marginTop: "12px" }}>
                  {school.desc}
                </p>

                {school.descBullets.length > 0 && (
                  <ul className="dossier-bullets">
                    {school.descBullets.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        <span className="dossier-bullet-mark">&rsaquo;</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </section>
      )}

      {/* DOSSIER DISPATCH & EDITION CROSS-NAV */}
      <section
        className="wire-band"
        aria-label="Contact Dispatch and Edition Navigation"
      >
        <div className="contact-classified">
          <div className="classified-box">
            <div className="brief-date">DOSSIER INQUIRIES</div>
            <h2 className="editorial-h3" style={{ marginTop: "4px" }}>
              {contactInfo.title}
            </h2>
            <p className="brief-desc">{contactInfo.subtitle}</p>
            <a
              href={`mailto:${contactInfo.email_address}`}
              className="classified-email"
            >
              {contactInfo.email_address}
            </a>
            <div className="hero-actions" style={{ marginTop: "14px" }}>
              <a
                href={`mailto:${contactInfo.email_address}`}
                className="swiss-btn swiss-btn-primary"
              >
                EMAIL DESK
              </a>
              <CopyEmailButton email={contactInfo.email_address} />
            </div>
          </div>
        </div>

        <div className="social-wire-panel">
          <div className="section-kicker">
            <span>CONTINUE READING</span>
            <span>EDITIONS</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginTop: "16px",
            }}
          >
            <Link href="/" className="edition-card-link">
              <div>
                <span className="edition-card-meta">SECTION A // RETURN</span>
                <span className="edition-card-title">
                  Front Page Broadsheet
                </span>
              </div>
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link href="/telemetry/" className="edition-card-link">
              <div>
                <span className="edition-card-meta">SECTION C // NEXT</span>
                <span className="edition-card-title">
                  Technical Calibration &amp; Spec Sheet
                </span>
              </div>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
