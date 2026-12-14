import type { ContactInfo, GreetingData } from "@chameleon/content";
import { GlassCard } from "./GlassCard";
import { CheckIcon, CopyIcon } from "./Icons";

interface HeroTileProps {
  greeting: GreetingData;
  contactInfo: ContactInfo;
  isHireable: boolean;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

export function HeroTile({
  greeting,
  contactInfo,
  isHireable,
  copiedEmail,
  onCopyEmail
}: HeroTileProps) {
  return (
    <GlassCard id="identity" className="span-hero" ariaLabelledBy="hero-title">
      <div className="hero-top-row">
        <div className="status-beacon" aria-label="System status online">
          <span className="status-beacon-dot" aria-hidden="true" />
          <span>
            {isHireable ? "OPEN FOR MISSIONS // HIREABLE" : "ORBITAL TELEMETRY // SYSTEMS NOMINAL"}
          </span>
        </div>
        <span className="handle-badge">@{greeting.username}</span>
      </div>

      <div className="tile-kicker">
        <span className="tile-kicker-bar" aria-hidden="true" />
        <span>NODE 01 // IDENTITY MATRIX</span>
      </div>

      <h1 id="hero-title" className="hero-heading">
        {greeting.title}
      </h1>

      <p className="hero-bio">{greeting.subTitle}</p>

      <div className="hero-actions">
        <button
          type="button"
          className="btn-primary-hud"
          onClick={onCopyEmail}
          aria-label={`Copy email address ${contactInfo.email_address}`}
        >
          {copiedEmail ? <CheckIcon /> : <CopyIcon />}
          <span>{copiedEmail ? "Email Copied" : `Copy ${contactInfo.email_address}`}</span>
        </button>

        {greeting.resumeLink && (
          <a
            href={greeting.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-hud"
          >
            <span>Download Resume</span>
          </a>
        )}

        <a href="#missions" className="btn-ghost-hud">
          <span>Mission Logs</span>
        </a>

        <a href="#comms" className="btn-ghost-hud">
          <span>Comms Dock</span>
        </a>
      </div>
    </GlassCard>
  );
}
