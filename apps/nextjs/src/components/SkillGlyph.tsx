import type { SVGProps } from "react";

interface SkillGlyphProps extends SVGProps<SVGSVGElement> {
  skillName: string;
}

/**
 * Crisp Swiss geometric technical glyphs for softwareSkills so icons never
 * depend on external FontAwesome CDNs.
 */
export function SkillGlyph({ skillName, className, ...rest }: SkillGlyphProps) {
  const key = skillName.toLowerCase().trim();

  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "square" as const,
    strokeLinejoin: "miter" as const,
    "aria-hidden": true,
    className,
    ...rest,
  };

  switch (key) {
    case "python":
      return (
        <svg {...common}>
          <path d="M9 3h6v5H7v4H4V7a4 4 0 0 1 4-4h1Z" />
          <path d="M15 21H9v-5h8v-4h3v5a4 4 0 0 1-4 4h-1Z" />
          <circle cx="10.5" cy="5.5" r="0.75" fill="currentColor" stroke="none" />
          <circle cx="13.5" cy="18.5" r="0.75" fill="currentColor" stroke="none" />
        </svg>
      );
    case "arduino":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="12" height="12" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
          <path d="M9.5 12h2M10.5 11v2M13 12h2" />
        </svg>
      );
    case "html":
      return (
        <svg {...common}>
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" />
          <path d="M8 8h8l-.5 4H9l.3 3 2.7.9 2.7-.9.2-1.5" />
        </svg>
      );
    case "css":
      return (
        <svg {...common}>
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" />
          <path d="M8 8h8l-.4 3.5H10m5.4 0-.4 3.5-3 1-3-1" />
        </svg>
      );
    case "javascript":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" />
          <path d="M10 10v6a2 2 0 0 1-2 2H7" />
          <path d="M17 11.5c0-.8-.7-1.5-1.6-1.5-.9 0-1.6.6-1.6 1.4 0 1.8 3.4 1.3 3.4 3.3 0 1-.8 1.8-1.9 1.8-1 0-1.8-.6-2-1.4" />
        </svg>
      );
    case "reactjs":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="1.75" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nodejs":
      return (
        <svg {...common}>
          <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7" />
          <path d="M9.5 14.5V9.5l5 5V9.5" />
        </svg>
      );
    case "npm":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="10" />
          <path d="M7 17v-6h3v6M12 11v8M12 11h3v4h-3M17 11v6M19 11v6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" />
          <path d="M8 12h8M12 8v8" />
        </svg>
      );
  }
}
