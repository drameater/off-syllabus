---
name: Off Syllabus
description: Grove — a sage and green visual index of curated computer science, AI, cybersecurity, and design resources.
colors:
  canvas: "#fbfdfb"
  page: "#ecf0e9"
  index: "#f0f5ee"
  raised: "#fbfdfb"
  ink: "#22382a"
  secondary: "#526a57"
  rule: "#d1decd"
  accent: "#28613e"
  accent-wash: "#dfeddc"
  on-accent: "#fff"
  image-edge: "#22382a1f"
  canvas-dark: "#17221b"
  page-dark: "#0f1812"
  index-dark: "#1f2e23"
  raised-dark: "#283a2c"
  ink-dark: "#edf6e9"
  secondary-dark: "#a3b89f"
  rule-dark: "#2f4433"
  accent-dark: "#a2d5a1"
  accent-wash-dark: "#2c4832"
  on-accent-dark: "#16321f"
  image-edge-dark: "#edf6e91f"
typography:
  wordmark:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 750
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 650
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  preview-title:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  resource-title:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 750
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  annotation:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.8
  navigation:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  domain:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  radius: "12px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-6: "24px"
  space-8: "32px"
  space-12: "48px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.radius}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "10px 16px"
  search-field:
    backgroundColor: "{colors.index}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "0 16px"
    width: "100%"
    height: "44px"
  navigation-item:
    textColor: "{colors.secondary}"
    typography: "{typography.navigation}"
    rounded: "{rounded.radius}"
    padding: "10px 12px"
  navigation-item-hover:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "10px 12px"
  navigation-item-current:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.accent}"
    rounded: "{rounded.radius}"
    padding: "10px 12px"
  resource-thumbnail:
    backgroundColor: "transparent"
    rounded: "{rounded.radius}"
    padding: "0"
    width: "100%"
  preview-label:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.radius}"
    padding: "5px 10px"
  fallback-tile:
    backgroundColor: "{colors.index}"
    textColor: "{colors.secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.radius}"
  appearance-button:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    rounded: "{rounded.radius}"
    width: "44px"
    height: "38px"
  appearance-button-selected:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.accent}"
    rounded: "{rounded.radius}"
    width: "44px"
    height: "38px"
  github-link:
    textColor: "{colors.secondary}"
    rounded: "{rounded.radius}"
    width: "44px"
    height: "44px"
  page-navigation:
    textColor: "{colors.secondary}"
    rounded: "{rounded.radius}"
    padding: "10px 12px"
  expanded-preview:
    backgroundColor: "{colors.index}"
    rounded: "{rounded.radius}"
    padding: "24px"
---

# Design System: Off Syllabus

## Overview

**Creative North Star: "Grove"**

Grove is the user-selected permanent system for Off Syllabus: sage surfaces, green actions, Manrope, and one corner radius. The category sidebar and the unframed gallery let authentic resource previews carry the visual interest. The interface stays quiet so that the resources lead.

The gallery, Index, and About share one header and one index sidebar. Index presents the README's resource groups as a reading page. About renders the README's introduction. There is no footer, no header descriptor, and no sidebar link to the raw README.

**Key Characteristics:**
- Sage reading surfaces and green interaction states in both appearances.
- Self-hosted Manrope with a small set of clearly separated type roles.
- One shared corner radius across every rounded surface and control.
- One left edge for the search field, every page title, and all content.
- One language for the current item: accent wash, accent ink, and more weight.
- Original categories, authentic previews, and inline resource inspection.

## Colors

Pale sage surfaces separate the page surround, the catalog, and the index. The dark appearance uses matching deep green neutrals. Appearance defaults to System, with explicit Light and Dark overrides.

### Primary

- **Accent:** links on interaction, the current item's ink, wordmark accents, primary actions, the Preview label, the caret, text selection, and keyboard focus.
- **Accent wash:** the fill of every current item: the current page, the current category, and the selected appearance. It always pairs with accent ink.
- **On accent:** the foreground on accent fills.

### Neutral

- **Canvas:** the catalog, secondary actions, and the empty image area inside the preview panel.
- **Page:** the outer surround and the page scrollbar track.
- **Index:** the sidebar, the search field, the appearance track, the preview panel, the fallback tile, and hover fills in the header.
- **Raised:** hover fills on the index tone. It is lighter than the index tone in both appearances, so a hover always lifts.
- **Ink:** primary reading text and typed search text.
- **Secondary:** annotations, domains, counts, placeholders, resting navigation, resting icons, and scrollbar thumbs.
- **Rule:** the header divider, compact-index dividers, button boundaries, and reading-page separators.
- **Image edge:** the 1px edge inside each thumbnail. It is ink at 12% opacity in both appearances.

Every text pair passes 4.5:1 in both appearances. The lowest pairs are secondary on index (5.3:1 light, 6.7:1 dark). The focus ring passes 6:1 on every surface.

**The Green Action Rule.** Use the accent only for action, selection, and focus. A missing image is none of these, so its tile is neutral.

## Typography

**Display Font:** Self-hosted Manrope, using the body stack.

**Body Font:** Self-hosted Manrope variable (weights 200–800), with UI sans-serif, system-ui, and sans-serif fallbacks.

**Character:** One sans-serif family connects the identity, gallery, navigation, and reading pages. Weight and spacing set the hierarchy.

### Hierarchy

- **Wordmark:** weight 750, tightly tracked, fixed to two lines with its SVG arrow inline. It is 28px at 840px and narrower, and 27px at 540px and narrower.
- **Headline:** weight 650 at 36px for category headings, page titles, and the empty-state heading. Phones use 28px. During a search, matching sections use 24px headings, because the status line leads.
- **Display weight:** every display heading uses weight 650, including the preview title (24px; 22px at 840px and narrower). Index group headings in the sidebar use weight 750 at 14px.
- **Resource title:** weight 750 at 15px with tight tracking; 16px on phones. The external-link arrow stays on the line of the title's last word.
- **Body:** 14px regular. Section descriptions are limited to 70ch. The expanded description uses 14px with 1.65 line height.
- **Annotation:** 13px secondary, clamped to two lines in the grid, with 1.8 line height. Phones use 14px.
- **Navigation:** category links use 13px on the wide sidebar and 12px on the compact sidebar and the compact menu. Current items use weight 600. Page links and buttons use 13px at weight 600; page links use 12px on phones.
- **Label:** 12px for counts, the Preview label, the fallback label, the expanded domain, Clear, and related links. Counts use tabular numerals.
- **Domain:** 11px in the grid, so common domains fit beside their titles; 12px on phones. No other text is smaller than 12px.
- **Search input:** 13px; 16px at 840px and narrower, so phones do not zoom the page.
- **Reading pages:** titles use 36px/1.2 at weight 650. Second-level headings use 26px/1.3 at weight 650. Third-level headings use 18px/1.4 at weight 750. Paragraphs and list items use 15px/1.85. On phones, titles use 28px and second-level headings use 22px.

**The Single Family Rule.** Keep the Manrope hierarchy. Do not add serif display type or ornamental monospace metadata.

## Layout

The catalog has a maximum width of 1328px inside a 24px page inset. The header and the body share a 240px sidebar track. The header is at least 120px tall. Main padding is 30px top, 36px horizontal, and 24px bottom.

**One left edge.** The search field, category headings, the Index and About titles, and all content start on the same vertical line. Reading columns are limited to 72ch and start on that line; they are not centered.

**One right edge.** On wide screens the header reserves the same scrollbar gutter as the main pane. The GitHub mark, the category count, and the grid end on the same line.

**The fixed frame.** At 841px and wider, the frame fills the window and never moves. The page does not scroll. The index sidebar and the main pane each scroll inside the frame. The main pane reserves its scrollbar gutter. Pane scrollbars are thin, with a secondary thumb and no track, so no band shows on systems with permanent scrollbars. With nothing focused, the scroll keys scroll the main pane.

**Breakpoints.**
- 1101px and wider: 240px sidebar, three grid columns, 36px by 24px gaps.
- 841–1100px: 216px sidebar, 28px horizontal padding, two grid columns, 32px by 20px gaps.
- 841–999px and 541–699px: the preview panel stacks.
- 840px and narrower: the page scrolls. The page inset is 16px. The sidebar becomes a native disclosure above the content, with two columns of links. The gallery has two columns. The frame is at least as tall as the window, so the canvas always reaches the bottom.
- 540px and narrower: no page inset and no frame radius. One grid column, 32px gap, 20px horizontal padding. The preview panel stacks, with 20px padding.
- 380px and narrower: header actions take their own row.

The title and domain row follows each thumbnail by 14px. Category headings and their counts stay vertically centered together at every width. During a search, visible sections are 48px apart.

The header places search first, then Index and About, then the appearance control and the GitHub link. Search is at most 340px wide on wide screens. Every header control is 44px tall. At 840px and narrower, navigation and search take a second row, and the GitHub mark and the last page link end on the content edge.

A first visit starts at the top of the page. The gallery adds no hash to a plain address. It corrects a wrong hash. After a deep link, Back, or Forward, the index shows the current link. Choosing a section in the index scrolls nothing, except to show the new section's start when the reader has scrolled past it.

## Elevation & Depth

There are no shadows. Sage tonal steps and thin rules establish depth. The catalog and sidebar have no border on wide screens. Resource entries have no card surface; image clipping defines each thumbnail. A 1px image edge lines the inside of each thumbnail, so pictures that match the canvas keep their shape: white screenshots in the light appearance, and transparent or dark pictures in the dark appearance. The edge is translucent ink, so it is faint on every picture. Hover fills are one tonal step lighter than the surface under them, in both appearances.

**Focus.** Keyboard focus uses a 2px accent outline with a 3px offset. The search field shows one ring around the whole field; the ring moves to Clear when Clear has keyboard focus. Close uses a tight ring so that it stays inside the panel. The main pane's ring sits inside the pane, because the pane touches the frame edge. The section heading and the main pane show a ring when they receive keyboard focus, so focus is never lost from view. Panes keep 8px of scroll padding so that a focused item at an edge shows its whole ring.

**Motion.** Motion runs only when the reader has not asked for reduced motion. The preview panel has one short reveal (180ms). The Preview label and the title arrow fade in 150ms. Buttons and thumbnails compress slightly while pressed (scale .97 and .99, 160ms). Colors and backgrounds change at once, so a theme change never shows a mixed state. Resource entries have no entrance animation.

**Hover.** Hover fills apply only where a pointer can hover, so a tap leaves no stuck state.

**The Flat Surface Rule.** Use tone and functional rules to separate surfaces. Keep resource entries unframed.

## Shapes

**The One Radius Rule.** Every nonzero corner radius uses the shared 12px token: the catalog, thumbnails, the expanded image, the panel, buttons, navigation items, the search field, the appearance control, the Preview label, the skip link, and focus rings. Do not add pills, circles, or other radii. The frame has no radius at 540px and narrower, where it meets the screen edge.

Thumbnails use a 1.6 aspect ratio with cover cropping. The expanded image keeps the picture's own shape: the image element takes the picture's aspect ratio, up to the column width and a maximum height (340px; 260px in the stacked form on wide screens). The radius therefore clips the picture itself. The shape comes from the loaded thumbnail, so the panel does not move when the large image arrives. Image elements and thumbnail bases have transparent backgrounds; no backing is imposed.

Inline SVGs supply the arrows, search, close, appearance, disclosure, and the standard GitHub mark. Line icons use a 1.6 stroke; the selected appearance icon uses a 2 stroke.

## Components

### Buttons

Primary and secondary actions are at least 44px tall, with 13px type at weight 600, 10px by 16px padding, a 1px boundary, and a label that never wraps. Primary uses accent and on-accent. Secondary uses canvas, ink, and rule. Hover reduces brightness to .95. Press compresses the button.

Close is a transparent 32px square with secondary ink, in the panel's top corner. Hover uses the raised tone and ink. Touch devices and phones use a 44px target. Search Clear is an unframed accent action with a 44px target.

### Header navigation and search

Search comes before the Index and About links. The links are 44px tall. Hover uses the index tone and ink. The current page uses accent wash and accent ink.

Search is a rounded index-tone field, 44px tall, with a magnifier, an accessible label, a transparent input, and a conditional Clear action. Typed text uses ink; the placeholder uses secondary. Clear appears without moving anything else.

Gallery search filters the original categories and announces results through a polite live region. The status line leads the results, and matching sections become 24px group labels. With no results, the empty state takes the heading's place: a headline, one sentence, and a secondary Clear search action. The status stays available to screen readers. Search on Index or About submits the query to the gallery.

### Appearance and repository actions

Light, Dark, and System are icon buttons in an index-tone track with 3px padding. The whole control is 44px tall, like every other header control. Each button draws 44px by 38px and keeps a 44px by 44px target. The selected appearance uses accent wash, accent ink, and a heavier icon stroke. Hover changes secondary to ink. `aria-pressed` identifies the selection.

System is the first-visit default and follows operating-system changes. A valid saved preference applies before the stylesheet paints. Choices persist when storage is available. Without JavaScript, CSS follows the system preference and the control stays hidden.

The GitHub link is a 44px target with a 21px standard mark in secondary ink. Hover adds the index tone and ink. It stays visible on every page and at every width.

### Category navigation

The category links carry compact labels with no counts. Hover uses the raised tone and ink. The current category uses accent wash, accent ink, and weight 600.

On devices with a mouse and no touch input, rows are 36px tall with a 2px gap, so more of the index fits in the window. Any device with touch input keeps 44px rows with a 4px gap.

The compact disclosure shows the same hierarchy in two columns. All labels share one text edge; the current item's wash extends past that edge. Choosing a category closes the compact menu. Returning to a wide window opens the index.

### Resource entries and inline preview

Each unframed entry places its linked title and its right-aligned domain on one baseline-aligned row, above the annotation. The domain takes at most 44% of the row and truncates with an ellipsis. In a column narrower than 250px, the domain moves under the title, so the title keeps the full width.

Hover or keyboard focus shows the thumbnail's Preview label. Touch devices show it always. The label uses the action colors, so it reads on any picture. Title links underline and use accent ink on hover or focus. Their external-link arrow appears in those states and stays visible on touch devices. On touch devices, title links and related links have 44px targets.

Use authentic source images or captured pages. A resource with no image shows a quiet index-tone tile with the label "No image available". The preview still opens, and the source link stays available.

Only one inline preview opens at a time, at the top of its section, above the grid. The two-column form uses a 1.15fr/1fr ratio, a 28px gap, and 24px padding; the text block centers on the image. The panel stacks where the text column would be too narrow. Close sits in the panel's top corner in every form except on phones, where it sits beside the title; in the stacked form on wide screens the image leaves that corner free.

The panel places its title and domain on one baseline-aligned row. A domain that does not fit drops below the title; it never breaks inside a word. The full description, the source action, and related links follow. An empty image area takes the default picture shape and shows the same "No image available" label.

When a preview opens, the view shows the panel with its section heading if both fit. Otherwise the panel goes to the top of the view. A heading is never cut in half. Keyboard opening focuses Close and keeps it in view. Close or Escape returns focus to the thumbnail. There is no focus trap. Category changes and search close the preview.

### Reading pages

Index preserves the README's resource-group content, order, lists, and links. Resource groups come from the Markdown structure, with the same category identities as the gallery. The README title, introduction, table of contents, and separators are excluded. Heading anchors support navigation. Links use the accent; hover strengthens the underline. List markers use secondary ink. About uses the same treatment for the README's introduction paragraphs.

## Do's and Don'ts

### Do:

- **Do** use Grove's sage surfaces, green actions, Manrope, and the shared radius in both appearances.
- **Do** mark every current item the same way: accent wash, accent ink, more weight.
- **Do** keep the shared left edge and the shared 44px control height.
- **Do** preserve original categories, resource order, authentic previews, and inline inspection.
- **Do** keep focus visible wherever keyboard focus goes, and keep 44px targets on touch devices.
- **Do** keep source links available when images fail.

### Don't:

- **Don't** add other radii, pills, circular controls, or cards around resources.
- **Don't** use the accent for anything except action, selection, and focus.
- **Don't** add serif display type, ornamental monospace metadata, shadows, or grid entrance animations.
- **Don't** animate colors or backgrounds; a theme change must not show a mixed state.
- **Don't** replace original categories with abstract labels, invented metaphors, or a marketing hero.
- **Don't** restore the removed footer, header descriptor, or raw README sidebar link.
