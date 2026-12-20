import { Component } from "solid-js";

export const SkillIcon: Component<{ name: string; class?: string }> = (props) => {
  const key = () => props.name.toLowerCase();

  if (key() === "python") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3c-3 0-4 1.3-4 3.2V9h4v1H6.5C4.6 10 3.5 11.4 3.5 13.8s1.1 3.7 3 3.7H8v-2.2c0-1.7 1.3-3.1 3.2-3.1h4.6c1.5 0 2.7-1.1 2.7-2.6V6.2C18.5 4.3 17 3 12 3Z" />
        <path d="M12 21c3 0 4-1.3 4-3.2V15h-4v-1h5.5c1.9 0 3-1.4 3-3.8s-1.1-3.7-3-3.7H16v2.2c0 1.7-1.3 3.1-3.2 3.1H8.2c-1.5 0-2.7 1.1-2.7 2.6v3.4C5.5 19.7 7 21 12 21Z" />
        <circle cx="10" cy="6" r="0.8" fill="currentColor" />
        <circle cx="14" cy="18" r="0.8" fill="currentColor" />
      </svg>
    );
  }

  if (key() === "arduino") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </svg>
    );
  }

  if (key() === "html") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" />
        <path d="M8.5 8h7l-.3 3.5H9.2l.2 2.5 2.6.8 2.6-.8.2-1.5" />
      </svg>
    );
  }

  if (key() === "css") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3Z" />
        <path d="M8 8h8l-4 3.5h3.5L15 15l-3 1-3-1-.2-1.5" />
      </svg>
    );
  }

  if (key() === "javascript") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <path d="M10.5 10v5.5c0 1.2-.7 2-1.8 2-.9 0-1.5-.4-1.8-1.1" />
        <path d="M17.2 11.2c-.3-.7-1-1.2-1.9-1.2-1.1 0-1.9.7-1.9 1.6 0 1 .8 1.4 2 1.8 1.3.4 2.1.9 2.1 2.1 0 1.2-1 2-2.3 2-1.2 0-2-.6-2.4-1.5" />
      </svg>
    );
  }

  if (key() === "reactjs") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="1.8" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (key() === "nodejs") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
        <path d="M9.5 15.2V8.8l5 6.4V8.8" />
      </svg>
    );
  }

  if (key() === "typescript" || key() === "ts") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <path d="M6.5 11.5h5M9 11.5v6.5" />
        <path d="M17.2 12.4c-.4-.6-1-.9-1.8-.9-1.1 0-1.9.6-1.9 1.5 0 1 .8 1.3 1.9 1.7 1.1.3 1.9.7 1.9 1.7 0 1-.8 1.6-2 1.6-.9 0-1.6-.3-2.1-1" />
      </svg>
    );
  }

  if (key() === "svelte") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M16.6 5.2a3.8 3.8 0 0 0-5.2-1.1L7.3 6.7a3.6 3.6 0 0 0-1.5 4.2c.2.6.6 1.1 1.1 1.5-.4.6-.5 1.4-.3 2.2a3.6 3.6 0 0 0 5 2.4l4.2-2.6a3.6 3.6 0 0 0 1.4-4.2c-.2-.6-.6-1.1-1.1-1.5.4-.6.6-1.4.3-2.2a3.4 3.4 0 0 0-.8-1.3Z" />
        <path d="M10.2 10.6l3.8-2.3M13.8 13.4l-3.8 2.3" />
      </svg>
    );
  }

  if (key() === "rust") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="7" />
        <path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M18.9 5.1l-1.7 1.7M6.8 17.2l-1.7 1.7" />
        <path d="M9.5 15.5v-7h3.2a2 2 0 0 1 0 4H9.5m3 0 2.2 3" />
      </svg>
    );
  }

  if (key() === "linux") {
    return (
      <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 9.5V7a3 3 0 0 1 6 0v2.5c1.6 1.5 2.5 3.6 2.5 5.8 0 1.6-.8 2.7-2 3.2H8.5c-1.2-.5-2-1.6-2-3.2 0-2.2.9-4.3 2.5-5.8Z" />
        <path d="M10.5 18.5 8 21M13.5 18.5 16 21M10.8 8.6l1.2.9 1.2-.9" />
        <circle cx="10.5" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
        <circle cx="13.5" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  // npm / default package
  return (
    <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12" rx="1.5" />
      <path d="M7 15V9h3v6M13 15V9h4v4.5h-2M15 9v6" />
    </svg>
  );
};

export const SocialIcon: Component<{ id: string; class?: string }> = (props) => {
  switch (props.id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" />
        </svg>
      );
    case "gmail":
      return (
        <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 4l16 16M20 4 4 20" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case "twitch":
      return (
        <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 3h17v11l-4 4h-4l-3 3v-3H4V3Z" />
          <path d="M10 8v4M15 8v4" />
        </svg>
      );
    case "discord":
      return (
        <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M8.5 7.5c2.2-.8 4.8-.8 7 0l1.5 1.5c1.5 2.5 2 5.2 1.2 8l-3 1.5-1.2-1.5c-1.3.3-2.7.3-4 0l-1.2 1.5-3-1.5c-.8-2.8-.3-5.5 1.2-8l1.5-1.5Z" />
          <circle cx="9.5" cy="12.5" r="1" fill="currentColor" />
          <circle cx="14.5" cy="12.5" r="1" fill="currentColor" />
        </svg>
      );
    default:
      // facebook / generic link
      return (
        <svg viewBox="0 0 24 24" class={props.class} fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2Z" />
        </svg>
      );
  }
};
