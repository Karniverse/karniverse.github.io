import Link from "next/link";
import { portfolioData } from "@/lib/content";

export function BroadsheetFooter() {
  const { greeting, contactInfo, socialList, socialMediaLinks } = portfolioData;

  return (
    <footer className="broadsheet-shell broadsheet-footer">
      <div className="footer-grid">
        <div>
          <div className="section-kicker">
            <span>COLOPHON</span>
            <span className="kicker-accent">THE KARMUKIL CHRONICLE</span>
          </div>
          <p className="footer-colophon">
            Printed statically in warm newsprint (#F3EFE6) and archival ink
            (#111111) with international vermilion (#FF3B00) calibration rules.
            Published by {greeting.username} using Next.js 15 App Router static
            export within the Project Chameleon portfolio archive.
          </p>
        </div>

        <div>
          <div className="section-kicker">
            <span>EDITIONS</span>
            <span>03</span>
          </div>
          <ul className="footer-links">
            <li>
              <Link href="/">01 // Front Page Broadsheet</Link>
            </li>
            <li>
              <Link href="/dossier/">02 // Career &amp; Academic Dossier</Link>
            </li>
            <li>
              <Link href="/telemetry/">03 // Technical Calibration &amp; Spec Sheet</Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="section-kicker">
            <span>DIRECT DISPATCH</span>
            <span>WIRE</span>
          </div>
          <ul className="footer-links">
            <li>
              <a href={`mailto:${contactInfo.email_address}`}>
                {contactInfo.email_address}
              </a>
            </li>
            {socialMediaLinks.display &&
              socialList.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target={item.url.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      item.url.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                  >
                    {item.label} {item.handle ? `(${item.handle})` : ""}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
