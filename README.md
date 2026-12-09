# CSF 2.0 Concept Lens

Version 1.0.2 · 9 December 2026

An interactive map of the core concepts in the NIST Cybersecurity Framework (CSF) 2.0 and how they relate. Select a concept to put it at the centre of the lens. Read its definition, then follow its links to related concepts.

Not affiliated with or endorsed by NIST.

## What it contains

| Item | Count |
|---|---|
| Concepts | 95 |
| CSF Categories | 22 |
| CSF Functions | 6 |
| Roles | 10 |
| Typed relationships | 161 |
| Hierarchy links | 100 |
| Security domains (a proposed grouping of CSF Categories) | 16 |

Each entry has a definition or description from NIST text.

## How to use it

- **Search.** Type a name, an identifier such as `GV.PO`, or a word from a definition. Press `/` to go to the search box. Close matches show when a word has a typo.
- **Browse.** Use **Functions**, **Domains** or **A to Z** to find an entry.
- **The lens.** The selected entry is at the centre, and its direct links are around it. On a wide screen, **Show second step** adds the links of those entries.
- **Read a link.** Point to or tap a line, a concept or a row in the list. The link then shows as a sentence, for example "Policy (GV.PO) states outcomes for Cybersecurity policy."
- **The list.** Under the lens, links are grouped by question: What it is, What it does, Who is involved, Related, Includes and Affected by.
- **Share.** **Copy link** copies a link to the entry on screen. Links such as `#l-risk` open an entry directly.
- **Phone.** The lens shows in a compact form. Use **View larger** to see the labels.

## How to read it

- **Shapes.** A circle is a concept, a square is a CSF Category or Function, and a person is a role.
- **Badges.** "CSF Function" and "CSF Category" mark the outcome groups of the CSF 2.0 Core. Their names show the CSF identifier, for example Policy (GV.PO).
- **Subcategories.** Each CSF Category includes all its Subcategories. A link based on a Subcategory is shown on its Category.
- **"Is a" and "is a type of".** "Is a" links a named CSF item to its set, for example "Tier 1 Partial is a Cybersecurity Framework Tier". "Is a type of" links a general concept to a broader one.
- **CSF Function column.** This shows where the CSF 2.0 Core names each concept. "CSF structure" groups the concepts that describe the Framework itself. It is not a CSF Function.
- **Security domains.** These group the CSF Categories. They are not a NIST term.
- **Relations.** The relations are the author's model, based on NIST text.

## Sources

Definitions come from these sources:
- NIST CSF 2.0 (NIST CSWP 29)
- Related NIST guidance, for example NIST SP 800-53r5, SP 800-37r2, SP 800-30r1, SP 800-61r3, SP 800-50r1, SP 800-218, IR 8286r1 and CSWP 50
- The NIST CSRC Glossary

Most definitions are quoted word for word. Some are edited to spell out abbreviations. A few are adapted from NIST text by the author. The author's audit workbook keeps the source, page, quote and verification status of each definition and relationship. That workbook is not part of this repository.

## Privacy and security

- The site makes no requests to other sites. Fonts and images are local files.
- The site has no analytics, no cookies and no tracking.
- The site stores one value in your browser: `csflens-hint`, which records that you closed the tip.
- A Content Security Policy lets the page load files from this site only.

## Accessibility

- You can reach every entry, link and control with the keyboard.
- A screen reader announces each new centre.
- The relation list holds the same links as the lens.
- The colours meet a contrast of at least 4.5:1 in light mode and in dark mode.
- When your system asks for reduced motion, the site shows no motion.

## Run it locally

The site is static and needs no build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Files

| Path | Contents |
|---|---|
| `index.html` | The page |
| `css/` | Page styles and font declarations |
| `js/config.js` | Site settings (author, profile link, site address) |
| `js/data.js` | Concepts, definitions and relationships |
| `js/lens.js` | The lens, search, browse panels and relation list |
| `fonts/` | Inter and Libre Caslon Text, with their OFL licences |
| `img/` | Tab icon and link-preview image |
| `LICENSE`, `LICENSE-CONTENT`, `NOTICE` | Licences, sources and disclaimer |

## Licence

| Part | Licence |
|---|---|
| Code (`index.html`, `css/`, `js/lens.js`, `js/config.js`) | MIT. See `LICENSE`. |
| The author's original content (concept selection, relationship model, security domains, adapted definitions) | CC BY 4.0. See `LICENSE-CONTENT`. |
| NIST text | A work of the US Government, not subject to copyright in the United States. See `NOTICE`. |
| Third-party wording quoted through NIST | Its owners keep their rights. See `NOTICE` section 4. |
| Fonts | SIL Open Font License 1.1 (`fonts/`) |

## Disclaimer

This site is an educational reference only. It is not professional, legal or compliance advice. Do not use it as the basis for a compliance or security decision until you check the official NIST publications at https://www.nist.gov/cyberframework.

The site is provided "as is", with no warranty of accuracy or completeness. The author is not liable for any use of it, and it is not maintained to any service level. NIST names are used only to identify the sources. The full text is in `NOTICE`.
