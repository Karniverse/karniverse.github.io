import { Component, For, Show, createSignal } from "solid-js";
import { portfolioData } from "@chameleon/content";
import { emitSignalPulse } from "../state/signalBus";
import { SocialIcon } from "./Icons";

export const CommsModule: Component = () => {
  const { socialList, socialMediaLinks, contactInfo } = portfolioData;
  const [copied, setCopied] = createSignal(false);

  const copyEmail = async () => {
    emitSignalPulse("COPY EMAIL JACK");
    try {
      await navigator.clipboard.writeText(contactInfo.email_address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="u04-comms" class="rack-module" aria-labelledby="comms-heading">
      <div class="rack-unit-bar">
        <div class="rack-unit-id">
          <span class="screw" aria-hidden="true" />
          <span>UNIT 04 // EXTERNAL I/O RACK &amp; DIRECT AUDIO-JACK PATCH</span>
        </div>
        <div class="rack-unit-status">
          <span class="patch-summary">9 CHANNELS // STEREO BUS READY</span>
        </div>
      </div>

      <div class="comms-grid">
        {/* Social Gel-Pill Rack */}
        <Show when={socialMediaLinks.display && socialList.length > 0}>
          <div class="social-rack-bay">
            <div class="subpanel-header">
              <span>Y2K GEL-PILL MATRIX // SOCIAL CHANNELS</span>
              <span class="subpanel-hint">EXTERNAL ROUTES</span>
            </div>

            <div class="gel-grid">
              <For each={socialList}>
                {(item) => (
                  <a
                    href={item.url}
                    target={item.url.startsWith("mailto:") ? undefined : "_blank"}
                    rel={item.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    class="gel-pill"
                    onClick={() => emitSignalPulse(`I/O ${item.label.toUpperCase()}`)}
                  >
                    <span class="gel-icon-ring" aria-hidden="true">
                      <SocialIcon id={item.id} class="gel-svg" />
                    </span>
                    <span class="gel-text">
                      <span class="gel-label">{item.label}</span>
                      <span class="gel-handle">{item.handle ?? "Direct Channel"}</span>
                    </span>
                    <span class="gel-arrow" aria-hidden="true">↗</span>
                  </a>
                )}
              </For>
            </div>
          </div>
        </Show>

        {/* Contact Info Audio-Jack Patch Block */}
        <div class="audio-jack-block">
          <div class="subpanel-header">
            <span>MASTER OUTPUT // DIRECT TRANSMISSION</span>
            <span class="subpanel-hint">TRS 1/4" JACK</span>
          </div>

          <div class="jack-panel-inner">
            <div class="trs-visual" aria-hidden="true">
              <div class="trs-nut">
                <div class="trs-washer">
                  <div class="trs-sleeve" />
                </div>
              </div>
              <div class="trs-led-stack">
                <span class="trs-led trs-led--lime" />
                <span class="trs-led trs-led--violet" />
                <span class="trs-led trs-led--chrome" />
              </div>
            </div>

            <div class="jack-copy">
              <h2 id="comms-heading" class="jack-title">
                {contactInfo.title}
              </h2>
              <p class="jack-subtitle">{contactInfo.subtitle}</p>

              <div class="email-terminal">
                <span class="email-prefix">LINE-OUT:</span>
                <a
                  href={`mailto:${contactInfo.email_address}`}
                  class="email-address"
                  onClick={() => emitSignalPulse("MAILTO PATCH")}
                >
                  {contactInfo.email_address}
                </a>
              </div>

              <div class="jack-actions">
                <a
                  href={`mailto:${contactInfo.email_address}`}
                  class="btn-chrome-lime"
                  onClick={() => emitSignalPulse("SEND MAIL")}
                >
                  PATCH MAIL CLIENT
                </a>
                <button
                  type="button"
                  class="btn-chrome-ghost"
                  onClick={copyEmail}
                >
                  {copied() ? "COPIED // +5V PULSE" : "COPY JACK ADDRESS"}
                </button>
              </div>
              <span class="sr-only" aria-live="polite">
                {copied() ? `Copied ${contactInfo.email_address} to clipboard` : ""}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
