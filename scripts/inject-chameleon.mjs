import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildHeadGuardScript } from "../packages/switcher/dist-node/head-guard.js";
import { normalizeBase } from "../packages/content/dist/index.js";

function walkHtml(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

export function injectChameleonIntoFrameworkDir(fwDir, fwId, rawBase) {
  const base = normalizeBase(rawBase);
  const guardScript = `<script data-chameleon-guard="1">${buildHeadGuardScript(fwId, base)}</script>`;
  const switcherTags = `\n<script type="module" src="${base}shared/switcher.js"></script>\n<chameleon-switcher data-fw="${fwId}" data-base="${base}"></chameleon-switcher>\n`;

  const htmlFiles = walkHtml(fwDir);
  for (const file of htmlFiles) {
    let html = readFileSync(file, "utf8");

    // Avoid duplicate injection if re-run
    if (!html.includes('data-chameleon-guard="1"')) {
      if (html.includes("<head>")) {
        html = html.replace("<head>", `<head>\n${guardScript}`);
      } else if (/<head\b[^>]*>/i.test(html)) {
        html = html.replace(/<head\b([^>]*)>/i, `<head$1>\n${guardScript}`);
      } else {
        html = `${guardScript}\n${html}`;
      }
    }

    if (!html.includes("<chameleon-switcher") && !html.includes('id="chameleon-host"')) {
      if (html.includes("</body>")) {
        html = html.replace("</body>", `${switcherTags}</body>`);
      } else {
        html += switcherTags;
      }
    }

    writeFileSync(file, html, "utf8");
  }

  return htmlFiles.length;
}
