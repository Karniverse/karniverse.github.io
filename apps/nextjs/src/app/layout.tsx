import type { Metadata } from "next";
import type { ReactNode } from "react";
import { normalizeBase } from "@chameleon/content";
import { buildHeadGuardScript } from "@chameleon/switcher/head-guard";
import { BroadsheetFooter } from "@/components/BroadsheetFooter";
import { BroadsheetHeader } from "@/components/BroadsheetHeader";
import { ChameleonBridge } from "@/components/ChameleonBridge";
import { portfolioData } from "@/lib/content";
import "./globals.css";

const base = normalizeBase(process.env.NEXT_PUBLIC_CHAMELEON_BASE || "/");
const headGuardCode = buildHeadGuardScript("nextjs", base);

export const metadata: Metadata = {
  title: {
    default: `The Karmukil Chronicle — ${portfolioData.greeting.username} Portfolio`,
    template: `%s | The Karmukil Chronicle`,
  },
  description: portfolioData.greeting.subTitle,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          data-chameleon-guard="1"
          dangerouslySetInnerHTML={{ __html: headGuardCode }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main broadsheet
        </a>
        <BroadsheetHeader />
        <main id="main-content">{children}</main>
        <BroadsheetFooter />
        <ChameleonBridge base={base} />
      </body>
    </html>
  );
}
