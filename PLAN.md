# Portfolio Design & Implementation Plan

> **Status: Finalized Plan — Ready for Your Go-Ahead to Build**
> Updated with your personal details and confirmed preferences. No application code will be written until you confirm to start building.

---

## 1. Visual Direction & Design Language

A high-contrast **editorial dark poster** portfolio inspired directly by the attached reference image:
- Matte obsidian black canvas (`#0A0A0A`) punctuated by monumental deep crimson typography (`#C4161C`).
- Dramatic layered depth in the hero where a portrait cuts across an oversized edge-to-edge background wordmark.
- Crisp 1px structural hairline rules (`#262626`) organizing projects, credentials, process steps, and contact details like a modern print monograph.
- Atmospheric deep-oxblood gradient accents confined to the hero glow and the right-hand quote panel so the boldness stays disciplined.

---

## 2. Design Token System

### Color Palette
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--bg-void` | `#0A0A0A` | Primary page background (matte obsidian) |
| `--bg-surface` | `#121212` | Elevated panels, project frame backing, skill tag fill |
| `--accent-crimson` | `#C4161C` | Monumental `PORTFOLIO` type, indices (`01`–`05`), stats, highlights |
| `--accent-oxblood` | `#4A080B` | Deep radial glows, bottom fade of hero wordmark, quote panel |
| `--ink-primary` | `#F2EFE9` | Bone off-white display names, headings, primary labels |
| `--ink-secondary` | `#9A9895` | Ash-grey bio copy, descriptions, contact metadata |
| `--border-hairline` | `#262626` | Crisp 1px grid dividers and outlined skill tags |

### Typography
| Role | Font Pairing | Usage |
| :--- | :--- | :--- |
| **Display Condensed** | `Anton` (or `Barlow Condensed` 800) | Massive hero `PORTFOLIO`, stacked name, section titles, crimson stat numerals, `01`–`05` markers |
| **Signature Script** | `Allura` (or `Pinyon Script`) | Used strictly twice: `"Hello, I'm"` above the name and handwritten signature under the quote |
| **Body & UI Sans** | `Inter` / `Plus Jakarta Sans` | Bio paragraphs, project metadata, education rows, skill tags, process descriptions, contact list |

---

## 3. Section-by-Section Layout Blueprint

```text
+----------------------------------------------------------------------+
| [Role Line 1 / Role Line 2]             AVAILABLE FOR FREELANCE  [+] |
+----------------------------------------------------------------------+
|              P   O   R   T  [ PORTRAIT ]  O   L   I   O              |
|  Hello, I'm                    CUTOUT                                |
|  [FIRST NAME]                  CENTERED         (+) Tagline snippet  |
|  [LAST NAME]                                                         |
|  [ROLE SUBTITLE]                                3+  Years Experience |
|  Short 3-4 line bio...                          40+ Projects Done    |
|  [o] AVAILABLE WORLDWIDE                        20+ Happy Clients    |
+----------------------------------------------------------------------+
| SELECTED PROJECTS                           VIEW ALL PROJECTS ->     |
|----------------------------------------------------------------------|
| [ Project 01 Img ]     [ Project 02 Img ]     [ Project 03 Img ]     |
| 01 TITLE            -> 02 TITLE            -> 03 TITLE            -> |
|    Category               Category               Category            |
+----------------------------------------------------------------------+
| EDUCATION & SKILLS   | WORK PROCESS           |  " (Quote Panel)     |
|                      |                        |  Deep crimson/       |
| EDUCATION            | 01 (icon) DISCOVER     |  oxblood gradient    |
|  Degree / Year       | 02 (icon) IDEATE       |                      |
|  Cert / Year         | 03 (icon) DESIGN       |  Personal manifesto  |
|                      | 04 (icon) DEVELOP      |  quote copy...       |
| SKILLS               | 05 (icon) DELIVER      |                      |
| [Tag] [Tag] [Tag]    |                        |  ~ Signature ~       |
| [Tag] [Tag] [Tag]    |                        |  Tagline + [+]       |
+----------------------------------------------------------------------+
| LET'S WORK   [+]     | (o) email@domain.com   |   [ Dark Laptop /    |
| TOGETHER             | (o) website.com        |     Device Mockup    |
| Availability note... | (o) +XX XXX XXXX       |     blended into     |
| (->) CTA BUTTON      | (o) City, Country      |     bottom-right ]   |
+----------------------------------------------------------------------+
```

### Detailed Sections
1. **Top Micro-Header Bar**: Minimal full-width bar with stacked role discipline on the left and availability indicator + crimson 4-point star on the right.
2. **Hero Section**:
   - Monumental crimson `PORTFOLIO` spanning edge-to-edge with a subtle vertical gradient fading into black.
   - Centered high-contrast portrait overlapping the wordmark with smooth edge blending.
   - Lower-left identity block (script greeting, stacked condensed name, crimson subtitle, concise bio, location badge).
   - Right-side tagline badge and 3 stacked crimson stat metrics.
3. **Selected Projects Band**:
   - Full-width header bar (`SELECTED PROJECTS` / `VIEW ALL PROJECTS →`).
   - 3-column rectangular project grid featuring sharp thumbnail previews, large crimson sequence numbers (`01`–`03`), title, category, and arrow affordance.
   - Clicking a project opens a clean case-study modal/drawer (role, overview, stack, highlights, live/repo links).
4. **Mid-Page 3-Column Editorial Band** (separated by 1px vertical rules):
   - **Education & Skills**: Chronological education entries with right-aligned crimson years, plus compact dark-bordered skill pill grid.
   - **Work Process**: 5-step vertical sequence (`Discover` → `Ideate` → `Design` → `Develop` → `Deliver`) with crimson indices, outlined circular icons, vertical connector line, and concise copy.
   - **Quote Panel**: Deep crimson-to-oxblood atmospheric panel with oversized quote mark, manifesto text, handwritten script signature, and closing tagline.
5. **Footer / Contact Band (`LET'S WORK TOGETHER`)**:
   - Left: Stacked display CTA headline, short collaboration prompt, and circular arrow action button.
   - Center: Icon-badged contact rows (Email, Website/Links, Phone, Location) with one-click copy support.
   - Right: Atmospheric dark device/workspace visual fading seamlessly into `#0A0A0A`.

---

## 4. Technical Architecture & File Plan

**Recommended Stack:** Vite + React with custom CSS Design Tokens (single source of truth in `src/styles/tokens.css` and `src/data/portfolio.js` so you can update text, stats, projects, and photos without touching layout code).

```text
p:/Portfolio/
├── index.html
├── package.json
├── public/
│   └── images/              # Portrait cutout, project thumbnails, footer visual
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   └── portfolio.js     # All personal copy, stats, projects, skills, contact
    ├── styles/
    │   ├── tokens.css       # Colors, fonts, spacing, hairline rules
    │   └── global.css       # Reset, layout grids, responsive breakpoints, motion
    └── components/
        ├── TopBar.jsx
        ├── Hero.jsx
        ├── ProjectsSection.jsx
        ├── ProjectModal.jsx
        ├── CredentialsGrid.jsx   # Education/Skills + Work Process + Quote Panel
        └── FooterCTA.jsx
```

*(Alternative: plain HTML/CSS/JS with zero build step if you prefer simpler hosting.)*

---

## 5. Responsive & Accessibility Checklist
- **Desktop (`1200px+`)**: Full poster layout with edge-to-edge `PORTFOLIO` wordmark and 3-column editorial grid.
- **Tablet (`768px–1199px`)**: Fluid wordmark scaling, 2-column project/credential layout with quote panel spanning full width below.
- **Mobile (`<768px`)**: Stacked vertical poster — portrait framed cleanly above identity block, 1-column project cards, stacked process/education/quote bands.
- **Motion**: Single subtle hero load transition only; `prefers-reduced-motion` respected throughout.
- **Accessibility**: Semantic landmarks, keyboard-focusable modal & links, `aria-label` on icon buttons, high-contrast legibility checked for crimson accents on black.

---

## 6. Confirmed Content & Placeholders

- **Name**: Saravanan S. (`Saro` for script signature)
- **Top Micro-Header**: `AI ENGINEER` / `FULL-STACK DEVELOPER` (left) | `OPEN TO OPPORTUNITIES` (right)
- **Tagline**: `AI Engineer & Full-Stack Developer | Final Year CCE Student`
- **About**: I'm a final-year Computer and Communication Engineering student at Gojan School of Business and Technology. I build AI-powered tools, fine-tune language models, and craft custom web experiences with a focus on clean, minimal design.
- **Portrait**: Clean placeholder silhouette/frame (easy swap in `public/images/portrait.*`).
- **Hero Stats** (right column, derived from your real profile):
  - `5+` Projects Built
  - `2` Engineering & Training Roles
  - `1` Fine-Tuned LLM (`Phi-2 / LoRA`)
- **Selected Projects (Main 3-Card Grid)**:
  1. `01` **MIT BOS AI** — AI Platform & Brand Identity *(Tech: placeholder)*
  2. `02` **DevPilot AI** — AI Coding Assistant *(React, TypeScript, Vite, Tailwind CSS, Node.js, Express.js, Supabase, AI API)*
  3. `03` **Linux Troubleshooting Assistant** — Fine-Tuned LLM *(Microsoft Phi-2, LoRA, Python, CUDA)*
- **Additional Projects (via `VIEW ALL PROJECTS`)**:
  4. `04` **Marzelet Corporate Website** — Corporate Web Experience
  5. `05` **Mentor Muse** — Mentoring Web Platform
- **Experience** (placed cleanly inside the Credentials column above Education):
  - **AI Engineer Intern** — Marzelet Info Technology Pvt Ltd (Ended Oct 2026): Built MIT BOS AI from scratch; designed MIT BOS Edu AI logo & brand identity; worked on company website & service pages.
  - **Technical Trainer**: Training students in Python Full Stack Development and Playwright automation.
- **Education**:
  - **B.E. Computer and Communication Engineering** — Gojan School of Business and Technology *(Final Year)*
- **Skills**: Python, C, C++, LLM Development, LoRA Fine-tuning, Phi-2, React, TypeScript, Vite, Tailwind CSS, Node.js, Express.js, Supabase, WordPress, Playwright, Linux, WSL, CUDA.
- **Quote Panel**: *"Build systems that think clearly, and interfaces that stay out of the way."* — signed *Saro*
- **Contact Placeholders**: Email, Phone, GitHub, LinkedIn, Location (all centralized in `src/data/portfolio.ts` for easy updates later).
- **Stack**: **Vite + React + TypeScript** with custom CSS design tokens.
