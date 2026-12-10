# CSF 2.0 Concept Lens

Version 2.0 · 10 December 2026

CSF 2.0 Concept Lens is an interactive map of cybersecurity concepts, built from NIST CSF 2.0 and other NIST sources, that shows how the concepts connect. Select a concept to put it at the centre of the lens. Read its definition, then follow its links to related concepts.

Not affiliated with or endorsed by NIST.

## What it contains

| Item | Count |
|---|---|
| Concepts | 95 |
| CSF Categories | 22 |
| CSF Functions | 6 |
| Roles | 10 |
| Security domains (a proposed grouping of CSF Categories, shown as entries with a "Domain" badge) | 16 |
| Typed relationships | 161 |
| Hierarchy links | 100 |
| Typed domain links | 164 |

Each concept, CSF Category, CSF Function and role has a definition or description from NIST text. The domain descriptions are the author's wording.

## How to use it

- **Usage tips.** The "How to use the Lens" box at the top of each page shows the usage tips. Close it to hide it. It stays closed on your next visit.
- **Functions map.** The start page shows the six CSF 2.0 Functions, with Govern in the centre. Select a Function to open it in the lens.
- **Domains page.** **Domains** at the top shows the 16 security domains as boxes, in one row for each CSF Function. Select a domain to see its concepts in the lens.
- **The lens.** The selected entry is at the centre, and its direct links are around it. Select any name to put it in the centre. **Show second step** adds the next ring of links, for every entry and on every screen size. On a phone, **View larger** shows the labels. With the second step on, you can scroll the larger lens.
- **Domains of a concept.** Under the definition, box chips name the domains of the concept. Point to a chip to read its link, for example "Asset is managed by Asset management domain".
- **Read a link.** Point to or tap a line, a name or a row in the list. The link then shows as a sentence, for example "Cybersecurity risk threatens Confidentiality."
- **The list.** Under the lens, links are grouped by question: What it is, What it does, Who is involved, Related, Includes and Affected by.
- **Search and index.** Type a name, an identifier such as `GV.PO`, or a word from a definition. Close matches show when a word has a typo. Press `/` to go to the search box. **Browse A to Z** beside the search box opens an index of all entries.
- **Share.** **Copy link** copies a link to the entry on screen. Links such as `#l-risk` open an entry directly.

## How to read it

- **Shapes.** A circle is a concept, a square is a CSF Category or Function, a box is a security domain, and a person is a role.
- **Badges.** "CSF Function" and "CSF Category" mark the outcome groups of the CSF 2.0 Core. Their names show the CSF identifier, for example Policy (GV.PO).
- **Subcategories.** Each CSF Category includes all its Subcategories. A link based on a Subcategory is shown on its Category.
- **"Is a" and "is a type of".** "Is a" links a named CSF item to its set, for example "Tier 1 Partial is a Cybersecurity Framework Tier". "Is a type of" links a general concept to a broader one, for example "Cybersecurity risk is a type of Risk".
- **CSF Function column.** This shows where the CSF 2.0 Core names each concept. "CSF structure" groups the concepts that describe the Framework itself. It is not a CSF Function.
- **Security domains.** These group the CSF Categories. They are not a NIST term. Each domain link has its own verb, based on the Core text of the domain's Categories, for example "Incident response domain triggers Incident recovery". A domain "is based on" the CSF Categories that it groups.
- **Relations.** The relations are the author's model, based on NIST text.

## Sources

Definitions come from these sources:
- NIST CSF 2.0 (NIST CSWP 29)
- Related NIST guidance, for example NIST SP 800-53r5, SP 800-37r2, SP 800-30r1, SP 800-61r3, SP 800-50r1, SP 800-218, IR 8286r1 and CSWP 50
- The NIST CSRC Glossary

Most definitions are quoted word for word. Some are edited to spell out abbreviations. A few are adapted from NIST text by the author. The author keeps a separate record of the source, page and quote of each definition and relationship. That record is not part of this repository.

## Privacy and security

- The site makes no requests to other sites. Fonts and images are local files.
- The site has no analytics, no cookies and no tracking.
- The site stores one value in your browser: `csflens-hint`, which records whether the usage tips box is open or closed.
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
| `js/data.js` | Concepts, definitions, relationships and domain links |
| `js/lens.js` | The maps, the lens, search, the A to Z index and the relation list |
| `fonts/` | Inter and Libre Caslon Text, with their OFL licences |
| `img/` | Tab icon and link-preview image |
| `LICENSE`, `LICENSE-CONTENT`, `NOTICE` | Licences, sources and disclaimer |

## Licence

| Part | Licence |
|---|---|
| Code (`index.html`, `css/`, `js/lens.js`, `js/config.js`) | MIT. See `LICENSE`. |
| The author's original content (concept selection, relationship model, security domains, domain links, adapted definitions) | CC BY 4.0. See `LICENSE-CONTENT`. |
| NIST text | A work of the US Government, not subject to copyright in the United States. See `NOTICE`. |
| Third-party wording quoted through NIST | Its owners keep their rights. See `NOTICE` section 4. |
| Fonts | SIL Open Font License 1.1 (`fonts/`) |

## Disclaimer

This site is an educational reference only. It is not professional, legal or compliance advice. Do not use it as the basis for a compliance or security decision until you check the official NIST publications at https://www.nist.gov/cyberframework.

The site is provided "as is", with no warranty of accuracy or completeness. To the extent permitted by law, the author is not liable for any use of it, and it is not maintained to any service level. NIST names are used only to identify the sources. The full text is in `NOTICE`.
