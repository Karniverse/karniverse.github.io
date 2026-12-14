import type { ContactInfo, SocialLinkItem } from "@chameleon/content";
import { GlassCard } from "./GlassCard";
import { CheckIcon, CopyIcon, SocialIcon } from "./Icons";

interface CommsDockTileProps {
  contactInfo: ContactInfo;
  socialList: SocialLinkItem[];
  showSocials: boolean;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

export function CommsDockTile({
  contactInfo,
  socialList,
  showSocials,
  copiedEmail,
  onCopyEmail
}: CommsDockTileProps) {
  return (
    <GlassCard id="comms" className="span-comms" ariaLabelledBy="comms-heading">
      <div className="comms-layout">
        <div>
          <div className="tile-kicker">
            <span className="tile-kicker-bar" aria-hidden="true" />
            <span>NODE 06 // ORBITAL COMMS DOCK</span>
          </div>
          <h2 id="comms-heading" className="tile-title">
            {contactInfo.title}
          </h2>
          <p className="tile-subtitle" style={{ marginBottom: 0 }}>
            {contactInfo.subtitle}
          </p>

          <div className="comms-email-box">
            <a href={`mailto:${contactInfo.email_address}`} className="btn-primary-hud">
              <SocialIcon id="gmail" />
              <span>{contactInfo.email_address}</span>
            </a>

            <button
              type="button"
              className="btn-ghost-hud"
              onClick={onCopyEmail}
              aria-label={`Copy ${contactInfo.email_address} to clipboard`}
            >
              {copiedEmail ? <CheckIcon /> : <CopyIcon />}
              <span>{copiedEmail ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        {showSocials && socialList.length > 0 && (
          <nav className="social-dock-grid" aria-label="Social media channels">
            {socialList.map((item) => {
              const isMail = item.url.startsWith("mailto:");
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  className="social-dock-link"
                >
                  <span className="social-dock-icon">
                    <SocialIcon id={item.id} />
                  </span>
                  <span className="social-dock-meta">
                    <span className="social-dock-label">{item.label}</span>
                    {item.handle && <span className="social-dock-handle">{item.handle}</span>}
                  </span>
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </GlassCard>
  );
}
