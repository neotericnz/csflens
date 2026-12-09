# CSF 2.0 Concept Lens

Version 1.0.1 · 9 December 2026

An interactive map of the core concepts in the NIST Cybersecurity Framework (CSF) 2.0 and how they relate. Select a concept to put it at the centre of the lens, see its definition, and follow its links.

- 133 entries: 95 concepts, 28 CSF outcomes (Functions and Categories) and 10 roles
- 156 typed relationships and 105 hierarchy links
- 16 security domains (a proposed grouping of CSF Categories)

The site is static and self-contained. It needs no build step, no server code, and no external network request at runtime.

## Folder contents

| Path | What it holds |
|---|---|
| `index.html` | The page |
| `css/lens.css` | Page styles |
| `css/fonts.css` | Font declarations (local files) |
| `js/config.js` | **Author name and LinkedIn address (edit this)** |
| `js/data.js` | Concepts, definitions and relationships |
| `js/lens.js` | The lens, search, browse panels and relation list |
| `fonts/` | Inter and Libre Caslon Text (woff2) with their OFL licences |
| `img/favicon.png`, `img/og-image.png` | Tab icon and link-preview image |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Before you publish

1. **Author and LinkedIn.** Open `js/config.js` and replace `[Author name]` and `#LINKEDIN_URL`. Use the full profile address, starting `https://`. The footer uses these values in 3 places. When the address starts with `https://`, the links open in a new tab.
2. **Link preview.** In `index.html`, replace `SITE_URL` (2 places, marked `DEPLOY`) with the full site address, for example `https://<user>.github.io/csf-concept-lens`. LinkedIn needs an absolute image address.
3. **Licence.** Replace the placeholder in `LICENSE`.
4. Keep the "Version 1.0.1" label and the "Not affiliated with or endorsed by NIST" footer.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
cd csf-concept-lens
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Links such as `#l-risk` open a concept directly.

## Deploy to GitHub Pages

1. Create a repository and upload the contents of this folder to the repository root (keep `.nojekyll`).
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, then select `main` and `/ (root)`. Save.
4. Wait for the deployment, then open the address that GitHub shows.
5. Set `SITE_URL` (step 2 above) to that address, commit, and check the preview in the LinkedIn Post Inspector.

## Sources and disclaimer

- **Sources.** Definitions come from NIST CSF 2.0 (NIST CSWP 29), related NIST guidance (for example NIST SP 800-53r5, SP 800-37r2, SP 800-61r3, SP 800-50r1, SP 800-218, IR 8286r1) and the NIST CSRC Glossary. Most are quoted word for word. Some are edited to spell out abbreviations, and a few are adapted from NIST text by the author.
- **How to read it.** CSF Functions show where the CSF 2.0 Core names each concept. Security domains group the CSF Categories and are not a NIST term. Relations are the author's model, based on NIST text.
- **Disclaimer.** Independent reference. Not affiliated with or endorsed by NIST.
- **Traceability.** The source, page, quote and verification status of each definition and relationship are kept in the author's audit workbook, which is not part of this folder.
