import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SkillGlyph } from "@/components/SkillGlyph";
import { SkillTicker } from "@/components/SkillTicker";
import {
  getSharedAssetSrc,
  portfolioData,
  splitDropCap,
} from "@/lib/content";

export default function FrontPageBroadsheet() {
  const {
    greeting,
    skillsSection,
    techStack,
    workExperiences,
    educationInfo,
    bigProjects,
    contactInfo,
    socialList,
    socialMediaLinks,
  } = portfolioData;

  const { firstChar, rest } = splitDropCap(greeting.subTitle);

  return (
    <>
      <SkillTicker />

      <div className="broadsheet-shell">
        {/* LEAD HERO SPREAD */}
        {greeting.displayGreeting && (
          <section className="hero-spread" aria-labelledby="front-lead-heading">
            <div className="hero-lead">
              <div className="section-kicker">
                <span>LEAD PROFILE STORY</span>
                <span className="kicker-accent">EDITION 01 // FRONT PAGE</span>
              </div>

              <h1
                id="front-lead-heading"
                className="editorial-h1"
                style={{ marginTop: "18px" }}
              >
                {greeting.title}
              </h1>

              <div className="hero-byline">
                <span>BY {greeting.username.toUpperCase()}</span>
                <span aria-hidden="true">/</span>
                <span>HARDWARE, IOT &amp; SYSTEMS ENGINEERING</span>
                <span aria-hidden="true">/</span>
                <span>UNCONVENTIONAL PROBLEM SOLVER</span>
              </div>

              <p className="dropcap-copy">
                <span className="dropcap-letter" aria-hidden="true">
                  {firstChar}
                </span>
                {rest}
              </p>

              <div className="hero-actions">
                <Link href="/dossier/" className="swiss-btn swiss-btn-primary">
                  OPEN CAREER DOSSIER &rarr;
                </Link>
                <Link href="/telemetry/" className="swiss-btn">
                  INSPECT TELEMETRY GAUGES &rarr;
                </Link>
                {greeting.resumeLink ? (
                  <a
                    href={greeting.resumeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="swiss-btn"
                  >
                    DOWNLOAD RESUME
                  </a>
                ) : null}
              </div>
            </div>

            <aside className="hero-sidebar" aria-label="Broadsheet Edition Index">
              <div>
                <div className="section-kicker">
                  <span>EDITION INDEX</span>
                  <span>AT A GLANCE</span>
                </div>

                <div className="index-table" style={{ marginTop: "12px" }}>
                  <div className="index-row">
                    <span className="index-row-label">Active Dispatches</span>
                    <span className="index-row-value">
                      {workExperiences.display
                        ? String(workExperiences.experience.length).padStart(2, "0")
                        : "00"}
                    </span>
                  </div>
                  <div className="index-row">
                    <span className="index-row-label">Calibration Bars</span>
                    <span className="index-row-value">
                      {techStack.viewSkillBars
                        ? String(techStack.experience.length).padStart(2, "0")
                        : "00"}
                    </span>
                  </div>
                  <div className="index-row">
                    <span className="index-row-label">Academic Degree</span>
                    <span className="index-row-value">
                      {educationInfo.display
                        ? String(educationInfo.schools.length).padStart(2, "0")
                        : "00"}{" "}
                      (B.E. MECH)
                    </span>
                  </div>
                  <div className="index-row">
                    <span className="index-row-label">Featured Projects</span>
                    <span className="index-row-value">
                      {bigProjects.display
                        ? String(bigProjects.projects.length).padStart(2, "0")
                        : "00"}{" "}
                      BUILDS
                    </span>
                  </div>
                  <div className="index-row">
                    <span className="index-row-label">Tooling Stack</span>
                    <span className="index-row-value">
                      {skillsSection.display
                        ? String(skillsSection.softwareSkills.length).padStart(2, "0")
                        : "00"}{" "}
                      SYSTEMS
                    </span>
                  </div>
                  <div className="index-row">
                    <span className="index-row-label">Social Wires</span>
                    <span className="index-row-value">
                      {socialMediaLinks.display
                        ? String(socialList.length).padStart(2, "0")
                        : "00"}{" "}
                      CHANNELS
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <Link href="/dossier/" className="edition-card-link">
                  <div>
                    <span className="edition-card-meta">SECTION B // ARCHIVE</span>
                    <span className="edition-card-title">
                      Career &amp; Academic Dossier
                    </span>
                  </div>
                  <span aria-hidden="true">&rarr;</span>
                </Link>

                <Link href="/telemetry/" className="edition-card-link">
                  <div>
                    <span className="edition-card-meta">SECTION C // SPEC SHEET</span>
                    <span className="edition-card-title">
                      Technical Telemetry &amp; Gauges
                    </span>
                  </div>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </aside>
          </section>
        )}

        {/* ASYMMETRIC 3-COLUMN SUMMARY */}
        <section className="tri-column-grid" aria-label="Core Broadsheet Columns">
          {/* COLUMN 1: WHAT I DO */}
          {skillsSection.display && (
            <article className="tri-col" aria-labelledby="col-skills-heading">
              <div className="section-kicker">
                <span>COLUMN I</span>
                <span className="kicker-accent">CAPABILITIES</span>
              </div>
              <h2
                id="col-skills-heading"
                className="editorial-h2"
                style={{ marginTop: "14px" }}
              >
                {skillsSection.title}
              </h2>
              <p className="col-subtitle">{skillsSection.subTitle}</p>

              <ul className="dispatch-list">
                {skillsSection.skills.map((skillLine, idx) => (
                  <li key={idx} className="dispatch-list-item">
                    <span className="dispatch-num">
                      0{idx + 1}.
                    </span>
                    <span>{skillLine}</span>
                  </li>
                ))}
              </ul>

              <div className="skill-badge-grid" aria-label="Software and Hardware Stack">
                {skillsSection.softwareSkills.map((item, idx) => (
                  <div
                    key={`${item.skillName}-${idx}`}
                    className="skill-badge"
                  >
                    <SkillGlyph skillName={item.skillName} />
                    <span>{item.skillName}</span>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* COLUMN 2: PROFICIENCY GAUGES */}
          {techStack.viewSkillBars && (
            <article className="tri-col" aria-labelledby="col-telemetry-heading">
              <div className="section-kicker">
                <span>COLUMN II</span>
                <span className="kicker-accent">CALIBRATION</span>
              </div>
              <h2
                id="col-telemetry-heading"
                className="editorial-h2"
                style={{ marginTop: "14px" }}
              >
                Proficiency
              </h2>
              <p className="col-subtitle">
                VERNIER BENCHMARKS ACROSS IOT, SYSTEMS, HARDWARE &amp; MEDIA
              </p>

              <div className="gauge-stack">
                {techStack.experience.map((bar, idx) => (
                  <div key={idx} className="gauge-item">
                    <div className="gauge-header">
                      <span className="gauge-name">{bar.Stack}</span>
                      <span className="gauge-pct">{bar.progressPercentage}</span>
                    </div>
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
                ))}
              </div>

              <div style={{ marginTop: "18px" }}>
                <Link href="/telemetry/" className="swiss-btn" style={{ width: "100%" }}>
                  FILTER &amp; INSPECT SPEC SHEET &rarr;
                </Link>
              </div>
            </article>
          )}

          {/* COLUMN 3: WORK DISPATCHES & EDUCATION BRIEF */}
          <article className="tri-col" aria-labelledby="col-dispatches-heading">
            <div className="section-kicker">
              <span>COLUMN III</span>
              <span className="kicker-accent">FIELD LOGS</span>
            </div>
            <h2
              id="col-dispatches-heading"
              className="editorial-h2"
              style={{ marginTop: "14px" }}
            >
              Work &amp; Education
            </h2>
            <p className="col-subtitle">
              CHRONOLOGICAL DISPATCHES &amp; ACADEMIC CREDENTIALS
            </p>

            <div className="brief-stack">
              {workExperiences.display &&
                workExperiences.experience.map((job, idx) => (
                  <div key={`${job.role}-${idx}`} className="brief-card">
                    <div className="brief-card-top">
                      <img
                        src={getSharedAssetSrc(job.companylogo)}
                        alt={`${job.company} mark`}
                        className="brief-logo-mini"
                        width={44}
                        height={44}
                      />
                      <div>
                        <div className="brief-date">{job.date}</div>
                        <h3 className="brief-role">{job.role}</h3>
                        <p className="brief-org">{job.company}</p>
                      </div>
                    </div>
                    <p className="brief-desc">{job.desc}</p>
                    {job.descBullets.length > 0 && (
                      <ul className="brief-bullets">
                        {job.descBullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

              {educationInfo.display &&
                educationInfo.schools.map((school, idx) => (
                  <div key={`${school.schoolName}-${idx}`} className="brief-card">
                    <div className="brief-card-top">
                      <img
                        src={getSharedAssetSrc(school.logo)}
                        alt={`${school.schoolName} crest`}
                        className="brief-logo-mini"
                        width={44}
                        height={44}
                      />
                      <div>
                        <div className="brief-date">
                          EDUCATION // {school.duration}
                        </div>
                        <h3 className="brief-role">{school.subHeader}</h3>
                        <p className="brief-org">{school.schoolName}</p>
                      </div>
                    </div>
                    <p className="brief-desc">{school.desc}</p>
                    {school.descBullets.length > 0 && (
                      <ul className="brief-bullets">
                        {school.descBullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
            </div>

            <div style={{ marginTop: "18px" }}>
              <Link href="/dossier/" className="swiss-btn" style={{ width: "100%" }}>
                READ FULL DOSSIER SPREADS &rarr;
              </Link>
            </div>
          </article>
        </section>

        {/* FEATURED PROJECTS EDITION */}
        {bigProjects.display && bigProjects.projects.length > 0 && (
          <section
            id="projects"
            className="projects-editorial-band"
            aria-labelledby="projects-editorial-heading"
          >
            <div className="projects-editorial-head">
              <div>
                <div className="section-kicker" style={{ borderTop: "none", paddingTop: 0 }}>
                  <span>SECTION D // SHIPPED BUILDS</span>
                  <span className="kicker-accent">
                    {String(bigProjects.projects.length).padStart(2, "0")} FEATURED REPOS
                  </span>
                </div>
                <h2
                  id="projects-editorial-heading"
                  className="editorial-h2"
                  style={{ marginTop: "10px" }}
                >
                  {bigProjects.title}
                </h2>
              </div>
              <p className="col-subtitle" style={{ margin: 0, maxWidth: "46ch" }}>
                {bigProjects.subtitle}
              </p>
            </div>

            <div className="projects-editorial-grid">
              {bigProjects.projects.map((proj, idx) => (
                <article key={proj.projectName} className="project-editorial-card">
                  <div className="brief-card-top">
                    <img
                      src={getSharedAssetSrc(proj.image)}
                      alt={`${proj.projectName} emblem`}
                      className="brief-logo-mini"
                      width={44}
                      height={44}
                    />
                    <div>
                      <div className="brief-date">
                        PRJ-{String(idx + 1).padStart(2, "0")}
                      </div>
                      <h3 className="brief-role">{proj.projectName}</h3>
                    </div>
                  </div>
                  <p className="brief-desc" style={{ flex: "1 1 auto" }}>
                    {proj.projectDesc}
                  </p>
                  {proj.footerLink && proj.footerLink.length > 0 && (
                    <div className="project-editorial-links">
                      {proj.footerLink.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="swiss-btn project-editorial-btn"
                        >
                          {link.name} &#8599;
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* CLASSIFIEDS & SOCIAL WIRE STRIP */}
        <section className="wire-band" aria-label="Contact and Social Wires">
          <div className="contact-classified">
            <div>
              <div className="section-kicker">
                <span>CLASSIFIEDS</span>
                <span className="kicker-accent">INBOX OPEN</span>
              </div>
              <h2 className="editorial-h2" style={{ marginTop: "14px" }}>
                {contactInfo.title}
              </h2>
              <p className="dropcap-copy" style={{ marginTop: "10px" }}>
                {contactInfo.subtitle}
              </p>
            </div>

            <div className="classified-box">
              <div className="brief-date">PRIMARY TELEGRAPH ADDRESS</div>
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
                  SEND DISPATCH
                </a>
                <CopyEmailButton email={contactInfo.email_address} />
              </div>
            </div>
          </div>

          {socialMediaLinks.display && (
            <div className="social-wire-panel">
              <div className="section-kicker">
                <span>TELEGRAPH NETWORK</span>
                <span>{String(socialList.length).padStart(2, "0")} CHANNELS</span>
              </div>
              <h2 className="editorial-h2" style={{ marginTop: "14px" }}>
                Social Wires &amp; Profiles
              </h2>

              <div className="social-wire-grid">
                {socialList.map((social) => {
                  const isMail = social.url.startsWith("mailto:");
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target={isMail ? undefined : "_blank"}
                      rel={isMail ? undefined : "noopener noreferrer"}
                      className="social-wire-item"
                    >
                      <span className="social-wire-label">
                        <span>{social.label}</span>
                        <span aria-hidden="true">&#8599;</span>
                      </span>
                      <span className="social-wire-handle">
                        {social.handle ?? social.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
