"use client";

import { useEffect } from "react";

interface ChameleonBridgeProps {
  base: string;
}

export function ChameleonBridge({ base }: ChameleonBridgeProps) {
  useEffect(() => {
    const host = document.getElementById("chameleon-host");
    if (!host) return;

    const scriptId = "chameleon-switcher-module";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "module";
      script.src = `${base}shared/switcher.js`;
      document.head.appendChild(script);
    }

    if (!host.querySelector("chameleon-switcher")) {
      const el = document.createElement("chameleon-switcher");
      el.setAttribute("data-fw", "nextjs");
      el.setAttribute("data-base", base);
      host.appendChild(el);
    }
  }, [base]);

  return <div id="chameleon-host" />;
}
