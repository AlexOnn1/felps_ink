---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface: home (single page)

Mode: Experience (portfolio/gallery) with a Persuade close (WhatsApp quote).
Audience: anime fans in Maceió arriving from the Instagram bio on a phone over 4G.
Action: build a quote and send it on WhatsApp. Proof: real tattoo photos, healed results, Instagram bio claim, Google reviews link.
Constraints: art direction pinned in CLAUDE.md; no invented numbers, testimonials or prices; photos pending from Alex.

## Direction contract

THESIS: The site reads as a seinen manga volume of Felps's work: pages of irregular panels with black gutters and caption boxes. It refuses the category default of a centered hero over a uniform 3-column Instagram grid.

OWN-WORLD: Obsidian #09090B pages, #111114/#18181B panels framed by 1px rgba(242,238,231,.10) with 0-2px corners, black gutters. Shippori Mincho B1 display in #F2EEE7, Geist body, JetBrains Mono uppercase captions that carry real data (style, body part, healed/fresh). Crimson #C81E2B only on the open-booking dot, the active filter tick and the quote CTA rule.

STORY: The visitor sees a real piece large, learns Felps is the anime specialist in Maceió with the bio's best-rated claim, browses panels by style, opens one to read its technical card, sees healed proof, understands the four-step process, then composes a quote and lands in WhatsApp with the message ready.

FIRST VIEWPORT: Mobile 390px: thin bar with FELPS INK wordmark and "Orçamento" link; a three-panel manga page (one tall 4:5 panel left at 2/3 width, two stacked panels right); below it the display line "Anime tattoo em Maceió." with the AGENDA ABERTA · JANEIRO badge; full-width "Montar orçamento" button reachable without scrolling. Desktop: display type in the left column, panel page right.

FORM: Manga page layout (panels, gutters, caption boxes). seed: none (pinned) "Editorial Mangá Seinen + Galeria de Arte Dark". Signature interaction: a gallery panel opens into the lightbox via a quick view transition with the technical card entering as a caption box. Motion grammar: one clip-path inset wipe per panel on first scroll-in, 420ms cubic-bezier(0.22,1,0.36,1); press scale 0.97.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
