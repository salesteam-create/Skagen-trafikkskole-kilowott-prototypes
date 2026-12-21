# Skagen Trafikkskole: website prototype (Kilowott)

A clickable website prototype for Skagen Trafikkskole (Stavanger and Sandnes). The visual language combines the DriveX and Gozy reference templates. It uses Skagen's own colours (red #E31119, black, white and greys) and Skagen's own content.

Live design canvas: https://claude.ai/artifact/XyXFZAcMaUG1zr2xGMLU2U

## What is in this repo

| Folder | Contents |
| --- | --- |
| `src/` | The build scripts that generate every page. Edit these, not the files in `canvas/`. |
| `canvas/project/` | The built pages (`*.dc.html`) and the canvas layout (`canvas.json`), as uploaded to the design canvas. |
| `assets/images/` | Every photo used. Each photo is used on one page only. |
| `previews/` | Full-page screenshots of the home page (desktop and 390 px mobile). |
| `site/` | The same pages as a normal website that runs in any browser (used for GitHub Pages). The root `index.html` opens `site/Main.dc.html`. |
| `assets/video/` | The hero video (18 seconds, no sound). |

## Pages

- **Main pages:** home, prices with calculator, booking flow, courses and dates.
- **Licences:** car (B), basic traffic course, moped car, motorcycle, car and trailer.
- **Information:** for parents, road to your licence, about us, contact.
- **Offices:** Stavanger and Sandnes.
- **Mobile frames (390 px):** home, prices and booking.

Every page has a Norwegian/English toggle in the main menu.

## Source files

| File | What it builds |
| --- | --- |
| `src/lib.js` | Shared styles, icons, image map and section helpers (headings, hero, FAQ, CTA). |
| `src/chrome.js` | Header and footer. |
| `src/main.js` | Home page. |
| `src/lic.js` | The five licence pages. |
| `src/tools.js` | Prices, courses and booking. |
| `src/info.js` | Parents, road to your licence, about, contact and the two office pages. |
| `src/mobile.js` | 390 px phone frames. |
| `src/build.js` | Writes everything to `canvas/project/`. |
| `src/preview.js` | Local screenshot renderer (needs Playwright with Chromium). |

## Build

Rebuild all pages:

```bash
node src/build.js "$(node -e "console.log(Object.keys(require('./src/heights.json')).join(','))")"
```

Update the browsable website in `site/` after a build:

```bash
node src/export-site.js
```

Render a page locally (page, width, language, output file):

```bash
node src/preview.js Main.dc.html 1440 no main.png
```

## Placeholders to confirm with Skagen

Text in [square brackets] is a placeholder and has not been invented. It covers:

- Review quotes
- Course dates (to come from TABS)
- Instructor roles and bios
- Two vehicle models
- Payment options
