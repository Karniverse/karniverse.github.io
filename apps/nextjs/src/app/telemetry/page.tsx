import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { TelemetryWorkbench } from "@/components/TelemetryWorkbench";
import { portfolioData } from "@/lib/content";

export const metadata: Metadata = {
  title: "Technical Calibration & Spec Sheet",
  description:
    "Interactive Swiss proficiency gauge table, capabilities, and technical specifications for Karmukil.",
};

export default function TelemetryPage() {
  const { contactInfo } = portfolioData;

  return (
    <div className="broadsheet-shell">
      <section className="dossier-header-band">
        <div className="section-kicker">
          <span>SECTION C // TECHNICAL CALIBRATION</span>
          <span className="kicker-accent">SPECIFICATION SHEET</span>
        </div>
        <h1 className="editorial-h1" style={{ marginTop: "16px" }}>
          Technical Calibration &amp; Spec Sheet
        </h1>
        <p className="dropcap-copy" style={{ marginTop: "12px" }}>
          Filterable vernier gauges across embedded IoT hardware, network
          virtualization, PC diagnostics, web interfaces, and mechanical
          service capabilities.
        </p>
      </section>

      <TelemetryWorkbench />

      <section
        className="wire-band"
        aria-label="Direct Dispatch Contact Card"
      >
        <div className="contact-classified">
          <div className="classified-box">
            <div className="brief-date">DIRECT DISPATCH CARD</div>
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
                INITIATE DISPATCH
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
            <Link href="/dossier/" className="edition-card-link">
              <div>
                <span className="edition-card-meta">SECTION B // ARCHIVE</span>
                <span className="edition-card-title">
                  Career &amp; Academic Dossier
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
