# Reference designs — Faidhaa Innovation Hub redesign v1

Source canvas: https://claude.ai/code/artifact/7350c1ac-a743-403b-af1b-e8f3bc96686b
("Faidhaa Innovation Hub website redesign", 5 artboards at 1440px wide)

| Board | Design height | Route in this repo | Page file |
|---|---|---|---|
| 01 Home | 6590px | `/` | `src/app/page.tsx` |
| 02 About | 6110px | `/about` | `src/app/about/page.tsx` |
| 03 Services | 6900px | `/services` | `src/app/services/page.tsx` |
| 04 Impact and Projects | 4250px | `/impact` | `src/app/impact/page.tsx` |
| 05 Contact | 2700px | `/contact` | `src/app/contact/page.tsx` |

## Design direction (from the canvas brief)
Instrument-style light layout, tech-meets-creativity frame, Wolff Olins-style service pillars and from→to case studies.

## Tokens
- Colours: Bright Blue `#0875F5`, Royal Blue `#0845B5`, Purple `#5720D5`, Deep Navy `#102653`, footer navy `#0B1B3D`, mist `#F3F6FC`, pill `#F1F4FA`, body text `#3C4760`, muted `#5B6478`, lines `#E7EBF3` / `#D9DFEA`.
- Type: Inter Tight 400–800 (UI and headlines), Instrument Serif regular + italic (ledes, quotes, accent words). Self-hosted via `@fontsource`.
- Content width 1360px, 40px side padding (20px under 760px). Radii: 999px pills/buttons, 22–32px cards and images.
- All tokens live in `src/app/globals.css` and `tailwind.config.js`.

## Images
The canvas's photos are stored in the design tool's private asset store and can't be exported from it, so the build uses:
- Faidhaa's own photos already in this repo (`public/company-images`, `public/leaders`) wherever they fit — the About founder and leadership portraits now use the real team photos instead of the design's grey placeholders.
- Free Pexels photos matching each slot's description in the design (`public/images`). Pexels IDs: 6700549, 30688596, 30879378, 3062540, 3062542, 34717769, 6281908, 34705724, 5940713, 3869649, 8154343, 30677714, 17489163, 30690402, 21335291, 5621943.

## Logo
The design's logo file wasn't exportable either. `public/brand/logo.svg` (dark text) and `public/brand/logo-light.svg` (footer) are stand-ins in the brand colours — replace both files with the real logo and every page picks it up.
