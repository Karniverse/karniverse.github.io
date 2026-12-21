import { useCallback, useEffect, useRef, useState } from "react";
import { normalizeBase, portfolioData } from "@chameleon/content";
import { StarfieldCanvas } from "./components/StarfieldCanvas";
import { HeroTile } from "./components/HeroTile";
import { EducationTile } from "./components/EducationTile";
import { SkillConstellationTile } from "./components/SkillConstellationTile";
import { TelemetryEqualizerTile } from "./components/TelemetryEqualizerTile";
import { CareerGrid } from "./components/CareerGrid";
import { ProjectsGrid } from "./components/ProjectsGrid";
import { CommsDockTile } from "./components/CommsDockTile";
import { CheckIcon } from "./components/Icons";

const BUILD_BASE = normalizeBase(import.meta.env.VITE_CHAMELEON_BASE || "/");

export function App() {
  const {
    greeting,
    educationInfo,
    skillsSection,
    techStack,
    workExperiences,
    bigProjects,
    socialList,
    socialMediaLinks,
    contactInfo,
    isHireable
  } = portfolioData;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [coords, setCoords] = useState({ x: 180, y: 42 });
  const toastTimerRef = useRef<number | null>(null);

  const handleCopyEmail = useCallback(async () => {
    const email = contactInfo.email_address;
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    setCopiedEmail(true);
    setToastMessage(
      success ? `Copied ${email} to clipboard` : `Email ready: ${email}`
    );

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
      setToastMessage(null);
    }, 2600);
  }, [contactInfo.email_address]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onPointerMove = (e: PointerEvent) => {
      const xDeg = Math.round((e.clientX / Math.max(1, window.innerWidth)) * 360);
      const yDeg = Math.round((e.clientY / Math.max(1, window.innerHeight)) * 180 - 90);
      setCoords({ x: xDeg, y: yDeg });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to orbital dashboard
      </a>

      <div className="orbital-grid-backdrop" aria-hidden="true" />
      <StarfieldCanvas />

      <header className="hud-header">
        <div className="hud-header-inner">
          <a href="#identity" className="hud-brand">
            <span className="hud-brand-dot" aria-hidden="true" />
            <span>ORBITAL HUD // {greeting.username}</span>
          </a>

          <nav className="hud-nav" aria-label="Section telemetry navigation">
            {greeting.displayGreeting && (
              <a href="#identity" className="hud-nav-link">
                Identity
              </a>
            )}
            {educationInfo.display && (
              <a href="#education" className="hud-nav-link">
                Education
              </a>
            )}
            {skillsSection.display && (
              <a href="#skills" className="hud-nav-link">
                Skills
              </a>
            )}
            {techStack.viewSkillBars && (
              <a href="#telemetry" className="hud-nav-link">
                Telemetry
              </a>
            )}
            {workExperiences.display && (
              <a href="#missions" className="hud-nav-link">
                Missions
              </a>
            )}
            {bigProjects.display && bigProjects.projects.length > 0 && (
              <a href="#projects" className="hud-nav-link">
                Projects
              </a>
            )}
            <a href="#comms" className="hud-nav-link">
              Comms
            </a>
          </nav>

          <div className="hud-coords" aria-hidden="true">
            <span>AZM {String(coords.x).padStart(3, "0")}°</span>
            <span>·</span>
            <span>ELV {coords.y >= 0 ? `+${coords.y}` : coords.y}°</span>
          </div>
        </div>
      </header>

      <main id="main-content" className="orbital-shell">
        <div className="bento-grid">
          {greeting.displayGreeting && (
            <HeroTile
              greeting={greeting}
              contactInfo={contactInfo}
              isHireable={isHireable}
              copiedEmail={copiedEmail}
              onCopyEmail={handleCopyEmail}
            />
          )}

          {educationInfo.display && educationInfo.schools.length > 0 && (
            <EducationTile educationInfo={educationInfo} buildBase={BUILD_BASE} />
          )}

          {skillsSection.display && (
            <SkillConstellationTile skillsSection={skillsSection} />
          )}

          {techStack.viewSkillBars && techStack.experience.length > 0 && (
            <TelemetryEqualizerTile techStack={techStack} />
          )}

          {workExperiences.display && workExperiences.experience.length > 0 && (
            <CareerGrid workExperiences={workExperiences} buildBase={BUILD_BASE} />
          )}

          {bigProjects.display && bigProjects.projects.length > 0 && (
            <ProjectsGrid bigProjects={bigProjects} buildBase={BUILD_BASE} />
          )}

          <CommsDockTile
            contactInfo={contactInfo}
            socialList={socialList}
            showSocials={socialMediaLinks.display}
            copiedEmail={copiedEmail}
            onCopyEmail={handleCopyEmail}
          />
        </div>

        <footer className="orbital-footer">
          <span>{greeting.username} // LIQUID GLASS BENTO COSMOS</span>
          <span>REACT 19 + VITE // PROJECT CHAMELEON</span>
        </footer>
      </main>

      {toastMessage && (
        <div className="hud-toast" role="status" aria-live="polite">
          <CheckIcon />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}

export default App;
