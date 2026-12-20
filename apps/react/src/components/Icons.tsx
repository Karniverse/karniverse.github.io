import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function SkillIcon({ name, ...props }: { name: string } & IconProps) {
  const key = name.toLowerCase();
  const baseProps: IconProps = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    ...props
  };

  if (key.includes("python")) {
    return (
      <svg {...baseProps}>
        <path d="M12 3c-3.2 0-3 1.4-3 2.9V8h6v1H7.5C5.2 9 4 10.6 4 13s1.1 4 3.4 4H9v-2.4c0-1.6 1.3-2.6 3-2.6h4c1.7 0 2.8-1 2.8-2.7V6c0-1.9-1.4-3-3.8-3H12z" />
        <path d="M12 21c3.2 0 3-1.4 3-2.9V16H9v-1h7.5c2.3 0 3.5-1.6 3.5-4s-1.1-4-3.4-4H15v2.4c0 1.6-1.3 2.6-3 2.6H8c-1.7 0-2.8 1-2.8 2.7V18c0 1.9 1.4 3 3.8 3H12z" />
        <circle cx="10.2" cy="5.6" r="0.7" fill="currentColor" stroke="none" />
        <circle cx="13.8" cy="18.4" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (key.includes("arduino")) {
    return (
      <svg {...baseProps}>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </svg>
    );
  }

  if (key.includes("html")) {
    return (
      <svg {...baseProps}>
        <path d="M4 3l1.6 16.2L12 21l6.4-1.8L20 3H4z" />
        <path d="M8.2 8h7.6l-.4 3.5H9.1l.3 3.1 2.6.8 2.6-.8.3-2.1" />
      </svg>
    );
  }

  if (key.includes("css")) {
    return (
      <svg {...baseProps}>
        <path d="M4 3l1.6 16.2L12 21l6.4-1.8L20 3H4z" />
        <path d="M8 8h8l-3.5 3.6h3.1l-.5 4.2-3.1 1-3.1-1-.2-1.8" />
      </svg>
    );
  }

  if (key.includes("javascript") || key === "js") {
    return (
      <svg {...baseProps}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M10.5 11.5v4.3c0 1-.6 1.7-1.6 1.7-.7 0-1.2-.3-1.5-.8" />
        <path d="M16.5 12.1c-.4-.4-1-.6-1.6-.6-1 0-1.7.5-1.7 1.3 0 .9.8 1.2 1.8 1.5 1 .3 1.7.7 1.7 1.7 0 .9-.8 1.5-1.9 1.5-.8 0-1.5-.3-2-.8" />
      </svg>
    );
  }

  if (key.includes("react")) {
    return (
      <svg {...baseProps}>
        <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (key.includes("node")) {
    return (
      <svg {...baseProps}>
        <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" />
        <path d="M9.5 14.5V9.5l5 5V9.5" />
      </svg>
    );
  }

  if (key.includes("npm")) {
    return (
      <svg {...baseProps}>
        <rect x="3" y="7" width="18" height="10" rx="1.5" />
        <path d="M7.5 17v-6.5h2.5V17M13 10.5v8.5M13 10.5h3.5V17M16.5 10.5V17" />
      </svg>
    );
  }

  if (key.includes("typescript") || key === "ts") {
    return (
      <svg {...baseProps}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M6.5 11.5h5M9 11.5v6.5" />
        <path d="M17.2 12.4c-.4-.6-1-.9-1.8-.9-1.1 0-1.9.6-1.9 1.5 0 1 .8 1.3 1.9 1.7 1.1.3 1.9.7 1.9 1.7 0 1-.8 1.6-2 1.6-.9 0-1.6-.3-2.1-1" />
      </svg>
    );
  }

  if (key.includes("svelte")) {
    return (
      <svg {...baseProps}>
        <path d="M16.6 5.2a3.8 3.8 0 0 0-5.2-1.1L7.3 6.7a3.6 3.6 0 0 0-1.5 4.2c.2.6.6 1.1 1.1 1.5-.4.6-.5 1.4-.3 2.2a3.6 3.6 0 0 0 5 2.4l4.2-2.6a3.6 3.6 0 0 0 1.4-4.2c-.2-.6-.6-1.1-1.1-1.5.4-.6.6-1.4.3-2.2a3.4 3.4 0 0 0-.8-1.3z" />
        <path d="M10.2 10.6l3.8-2.3M13.8 13.4l-3.8 2.3" />
      </svg>
    );
  }

  if (key.includes("rust")) {
    return (
      <svg {...baseProps}>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M18.9 5.1l-1.7 1.7M6.8 17.2l-1.7 1.7" />
        <path d="M9.5 15.5v-7h3.2a2 2 0 0 1 0 4H9.5m3 0 2.2 3" />
      </svg>
    );
  }

  if (key.includes("linux")) {
    return (
      <svg {...baseProps}>
        <path d="M9 9.5V7a3 3 0 0 1 6 0v2.5c1.6 1.5 2.5 3.6 2.5 5.8 0 1.6-.8 2.7-2 3.2H8.5c-1.2-.5-2-1.6-2-3.2 0-2.2.9-4.3 2.5-5.8z" />
        <path d="M10.5 18.5 8 21M13.5 18.5 16 21M10.8 8.6l1.2.9 1.2-.9" />
        <circle cx="10.5" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
        <circle cx="13.5" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg {...baseProps}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l2.5 2.5" />
    </svg>
  );
}

export function SocialIcon({ id, ...props }: { id: string } & IconProps) {
  const key = id.toLowerCase();
  const baseProps: IconProps = {
    width: 17,
    height: 17,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.85,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    ...props
  };

  switch (key) {
    case "github":
      return (
        <svg {...baseProps}>
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...baseProps}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
        </svg>
      );
    case "gmail":
    case "email":
      return (
        <svg {...baseProps}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...baseProps}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
          <polygon points="10,9.5 15.5,12 10,14.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "twitter":
      return (
        <svg {...baseProps}>
          <path d="M4 4l16 16M20 4L4 20" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...baseProps}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "twitch":
      return (
        <svg {...baseProps}>
          <path d="M4 3h16v11l-4 4h-4l-3 3v-3H4V3z" />
          <path d="M11 8v4M15 8v4" />
        </svg>
      );
    case "discord":
      return (
        <svg {...baseProps}>
          <path d="M8 7.5c2.6-.7 5.4-.7 8 0l1.8 2c.9 2.3.9 5.2 0 7.2-1.6 1-3.3 1.3-5.8 1.3s-4.2-.3-5.8-1.3c-.9-2-.9-4.9 0-7.2l1.8-2z" />
          <circle cx="9.8" cy="12.6" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.2" cy="12.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...baseProps}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    default:
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M2 12h20M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
  }
}

export function CopyIcon(props: IconProps) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
