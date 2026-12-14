# Project Chameleon — Multi-Framework Portfolio

Eight standalone portfolio builds in eight frameworks—**SvelteKit**, **Next.js**, **React**, **Vue 3**, **Astro**, **SolidJS**, **Angular 19**, and **Lit**—with eight radically different visual designs, unified into a single static `dist/` bundle for **GitHub Pages**.

## How It Works

- **Single Root Data File ([portfolio.json](./portfolio.json))**: Edit one plain JSON file at the root of the repo (`greeting`, `skillsSection`, `techStack`, `workExperiences`, `educationInfo`, `socialMediaLinks`, `contactInfo`) and run `pnpm build` to update all 8 sites at once. Shared images live in `packages/content/assets/`.
- **Pre-Paint Refresh Dispatcher (`packages/switcher` + `packages/router`)**:
  - Visiting `/` routes into one of the 8 frameworks.
  - Pressing `F5` / Browser Refresh automatically morphs to the next framework (Sequential Rotate or Chaos Random), unless **Pin / Lock** is enabled.
- **Shadow-DOM Switcher (`<chameleon-switcher>`)**: Floating control pill + `Ctrl/Cmd + K` Portal Modal injected cleanly across every framework HTML output.
- **100% Static GitHub Pages Output**: Includes `.nojekyll` (preserving `_next/` and `_app/`) and dynamic `CHAMELEON_BASE` support for both custom domains (`/`) and project subpaths (`/<repo>/`).

## Local Commands

```bash
# Install all workspace dependencies
pnpm install

# Build shared packages + all 6 apps + unified dist/
pnpm build

# Build for a GitHub Pages repository subpath (e.g. /portfolio/)
# PowerShell: $env:CHAMELEON_BASE="/portfolio/"; pnpm build
# Bash: CHAMELEON_BASE=/portfolio/ pnpm build

# Preview unified dist/ locally
pnpm preview
```
