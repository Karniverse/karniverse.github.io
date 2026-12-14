"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { portfolioData } from "@/lib/content";

const EDITION_ROUTES = [
  { href: "/", code: "01", label: "Front Page" },
  { href: "/dossier/", code: "02", label: "Dossier" },
  { href: "/telemetry/", code: "03", label: "Telemetry" },
] as const;

function normalizeRoute(path: string | null): string {
  if (!path) return "/";
  const trimmed = path.replace(/\/+$/, "");
  return trimmed === "" ? "/" : `${trimmed}/`;
}

export function BroadsheetHeader() {
  const pathname = usePathname();
  const activeRoute = normalizeRoute(pathname);
  const { greeting, contactInfo, isHireable } = portfolioData;

  return (
    <>
      <header className="broadsheet-shell" aria-label="Newspaper Masthead">
        <div className="edition-strip">
          <div className="edition-strip-group">
            <span>VOL. XV // NO. 01</span>
            <span aria-hidden="true">•</span>
            <span>NEXT.JS 15 STATIC EDITION</span>
            <span aria-hidden="true">•</span>
            <span>PUBLISHER: {greeting.username.toUpperCase()}</span>
          </div>
          <div className="edition-strip-group">
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {isHireable
                ? "DISPATCH: OPEN TO ROLES"
                : "STATUS: INDEPENDENT / SELECTIVE COMMISSIONS"}
            </span>
          </div>
        </div>

        <div className="masthead-banner">
          <div className="masthead-ear">
            <strong>SWISS EDITION</strong>
            Hardware, IoT, Systems &amp; QA Engineering Broadsheet
          </div>

          <div className="masthead-title-wrap">
            <p className="masthead-kicker">Swiss Kinetic Broadsheet</p>
            <p className="masthead-title">THE KARMUKIL CHRONICLE</p>
            <p className="masthead-subline">
              {greeting.username} • Engineer, Maker &amp; Innovation-Driven Problem Solver
            </p>
          </div>

          <div className="masthead-ear">
            <strong>DIRECT WIRE</strong>
            {contactInfo.email_address}
          </div>
        </div>
      </header>

      <nav className="sticky-edition-nav" aria-label="Broadsheet Editions">
        <div className="edition-nav-inner">
          <div className="edition-nav-links">
            {EDITION_ROUTES.map((route) => {
              const isActive = activeRoute === route.href;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={`edition-nav-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="edition-nav-code">{route.code}</span>
                  <span>{route.label}</span>
                </Link>
              );
            })}
          </div>

          <a
            href={`mailto:${contactInfo.email_address}`}
            className="edition-nav-dispatch"
          >
            WIRE DESK: {contactInfo.email_address}
          </a>
        </div>
      </nav>
    </>
  );
}
