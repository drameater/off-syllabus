---
name: Off Syllabus
description: Grove — a sage and green visual index of curated computer science and cybersecurity resources.
colors:
  canvas: "#fbfdfb"
  page: "#ecf0e9"
  index: "#f0f5ee"
  ink: "#22382a"
  secondary: "#526a57"
  rule: "#d1decd"
  accent: "#28613e"
  accent-wash: "#dfeddc"
  on-accent: "#fff"
  canvas-dark: "#17221b"
  page-dark: "#0f1812"
  index-dark: "#1f2e23"
  ink-dark: "#edf6e9"
  secondary-dark: "#b2c7ae"
  rule-dark: "#3c5440"
  accent-dark: "#a2d5a1"
  accent-wash-dark: "#2c4832"
  on-accent-dark: "#16321f"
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
    fontWeight: 600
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
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.45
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
    textColor: "{colors.secondary}"
    rounded: "{rounded.radius}"
    padding: "0 16px"
    width: "100%"
  navigation-item:
    textColor: "{colors.secondary}"
    typography: "{typography.navigation}"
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
  appearance-button:
    backgroundColor: "transparent"
    textColor: "{colors.secondary}"
    rounded: "{rounded.radius}"
    width: "44px"
    height: "44px"
  appearance-button-selected:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.accent}"
    rounded: "{rounded.radius}"
    width: "44px"
    height: "44px"
  github-link:
    textColor: "{colors.ink}"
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

Grove is the user-selected permanent system for Off Syllabus: sage surfaces, green actions, Manrope, and a consistent corner radius. The original category sidebar and unframed gallery let authentic resource previews carry the visual interest. Resource titles, annotations, and domains remain tightly grouped, with breathing room between entries.

The shared header gives the gallery, Index, and About the same wordmark, navigation, search, appearance controls, and GitHub link. Index presents the README’s resource groups as a reading page without rewriting their content; About renders its introduction paragraphs with their original formatting. There is no footer, header descriptor, or sidebar link to the raw README.

**Key Characteristics:**
- Sage reading surfaces and green interaction states in both appearances.
- Self-hosted Manrope with compact, clearly separated type roles.
- One shared corner radius across every rounded surface and control.
- Original categories, authentic previews, and inline resource inspection.
- A shared header and sidebar across gallery and reading pages.

## Colors

Pale sage surfaces separate the page surround, catalog, and index. Dark appearance uses corresponding deep green neutrals. Appearance defaults to System with explicit Light and Dark overrides.

### Primary

- **Accent:** green for links on interaction, selected navigation, wordmark accents, primary actions, caret, and keyboard focus.
- **Accent wash:** selected navigation and unavailable-image fallbacks, paired with accent text.
- **On accent:** primary-action and text-selection foreground.

### Neutral

- **Canvas:** catalog, secondary actions, selected appearance control, and small hover surfaces.
- **Page:** outer surround and scrollbar track.
- **Index:** sidebar, search field, appearance group, and expanded preview.
- **Ink:** primary reading text.
- **Secondary:** annotations, domains, counts, and supporting navigation.
- **Rule:** header and compact-index dividers, button boundaries, and reading-page separators.

**The Green Action Rule.** Use the accent for action, selection, focus, and existing wordmark accents; keep reading surfaces sage and neutral.

## Typography

**Display Font:** Self-hosted Manrope, using the body stack.

**Body Font:** Self-hosted Manrope variable (weights 200–800), with UI sans-serif, system-ui, and sans-serif fallbacks.

**Character:** One sans-serif family connects the identity, gallery, navigation, and reading pages. Weight and spacing establish hierarchy without decorative metadata styles.

### Hierarchy

- **Wordmark:** weight 750, tightly tracked, and fixed to two lines with its SVG arrow inline. It reduces to 28px at 840px and 27px at 540px.
- **Headline:** category headings use weight 650 at 36px; phones use 28px. Index group headings use weight 750 at 14px/1.4.
- **Preview title:** weight 600 at 24px/1.15, reducing to 22px at 840px.
- **Resource title:** weight 750 with tight tracking; increases from 15px to 16px on phones.
- **Body:** regular base reading text. Section descriptions are limited to 70ch.
- **Annotation:** muted, clamped to two lines in the grid, with 1.8 line height. Phones increase resource annotations to 14px; expanded descriptions use 1.75 line height.
- **Navigation:** category links use 12px; selected items use weight 600. Page links use 13px at weight 600, reducing to 12px on phones. Counts use tabular numerals.
- **Domain:** regular 11px metadata, increasing to 12px on phones. Search input increases from 13px to 16px at 840px.
- **Reading pages:** page titles use 36px/1.2 at weight 650; second-level headings use 26px/1.3 at weight 650; third-level headings use 18px/1.4 at weight 750. Paragraphs and list items use 15px/1.85. Phone page titles become 28px and second-level headings become 24px.

**The Single Family Rule.** Preserve the Manrope hierarchy; do not introduce serif display type or ornamental monospace metadata.

## Layout

The catalog has a maximum width of 1328px within a 24px page inset. Its header and body share a 240px sidebar track. The header is at least 120px tall. Main padding is 30px top, 36px horizontal, and 24px bottom. The desktop category index is sticky, 24px from the viewport top.

At 1100px and below, the sidebar becomes 216px and main horizontal padding becomes 28px. Between 841px and 999px, the resource grid has two columns and the expanded preview stacks. At 840px and below, the page inset becomes 16px, the sidebar becomes a native disclosure above the content, and opened navigation uses two columns. Main padding becomes 24px; the gallery remains two columns. At 540px and below, the page inset disappears, the gallery becomes one column, and main horizontal padding becomes 20px.

The default grid has three equal columns with 36px row and 24px column gaps. Intermediate desktop gaps are 32px by 20px; compact layouts use 32px by 24px; phones use a 32px gap. The title/domain row follows each thumbnail by 14px. Category headings and their resource counts stay vertically centered together at every viewport width. Visible search-result sections are separated by 48px.

The shared header places search before Index/About, followed by appearance and GitHub actions. Search is at most 340px wide on desktop. At 840px and below, navigation and search occupy a second row while actions remain beside the wordmark. At 380px and below, actions get their own second row and navigation/search become the third row. Controls stay visible throughout.

Index and About use centered reading columns limited to 72ch inside the same header/sidebar shell. Index contains the README’s resource groups, excluding its title, introduction, table of contents, and separators. Resource heading anchors remain native links. Sidebar category links return to the gallery; reading-page search submits to gallery search.

## Elevation & Depth

There are no shadows. Sage tonal changes and thin functional rules establish depth. The catalog and sidebar have no perimeter or separating border on desktop. Resource entries have no enclosing card surface; image clipping defines each thumbnail. Expanded previews use the index tone.

Preview opening has one short reveal, enabled only when reduced motion is not requested. Resource entries have no entrance animation. Keyboard focus uses an accent outline (2px with a 5px offset). Search adds a 1px accent outline around its container, while the input uses a closer 2px outline offset.

**The Flat Surface Rule.** Use tone and functional rules to separate surfaces; preserve unframed resource entries.

## Shapes

**The One Radius Rule.** Every nonzero CSS corner radius uses the shared radius token (12px). Apply it consistently to the catalog, thumbnail, image interior, expanded panel, button, navigation item, search field, and appearance control. Do not add pill, circle, or alternate-radius surface variants.

Source images remain rectangular with restrained corner clipping. Thumbnails use a 1.6 aspect ratio with cover cropping; expanded imagery uses containment to preserve the full image. Image elements, thumbnail bases, and expanded image containers have transparent backgrounds; no white backing is imposed. Valid images hide their fallbacks, and the existing shared-radius containers supply the clipping. Inline SVGs supply arrows, search, close, appearance, disclosure, and the standard GitHub mark.

## Components

### Buttons

Primary and secondary actions have a minimum height of 44px, 12px type at weight 500, 10px by 16px padding, and a 1px boundary. Primary uses accent and on-accent; secondary uses canvas, ink, and rule. Hover reduces brightness to .95. The shared focus outline remains visible.

The preview close action is transparent with secondary ink, changing to canvas and ink on hover. It is 32px square on desktop and 44px on phones or coarse pointers. Search Clear is an unframed accent action with a 44px minimum height.

### Header navigation and search

Search appears before the native Index and About links, whose minimum height is 44px. Hover and the current page use accent wash and accent ink. Search is a rounded index-tone field in the shared header, with a magnifier, accessible label, transparent input, and conditional Clear action. The field uses 16px horizontal padding, reducing to 12px on phones. It has no bottom-rule treatment.

Gallery search filters the original categories and announces results through a polite live region. Search on Index or About submits the query to the gallery. The empty state supplies a secondary Clear search action.

### Appearance and repository actions

Light, Dark, and System use icon-only, accessible 44px buttons with 18px SVGs. Their group uses index tone and 3px padding. The selected preference uses canvas and accent ink; unselected hover changes secondary to primary ink. `aria-pressed` identifies selection.

System is the first-visit default and follows operating-system changes. A valid saved preference applies before the stylesheet paints. Choices persist when storage is available; denied storage leaves controls working for the current session. Without JavaScript, CSS follows the system preference and the appearance group stays hidden.

The GitHub repository link is a 44px icon target with a 23px standard mark and accessible name. Hover adds index tone. It stays visible on every page and viewport.

### Category navigation

The original category links contain compact labels without sidebar counts. Targets are at least 44px tall. Hover uses canvas and ink; the current category uses accent wash, accent ink, and weight 600. The compact native disclosure exposes the same hierarchy. Category selection closes the compact menu; returning to desktop opens it.

### Resource entries and inline preview

Each unframed entry places its linked title and right-aligned domain in one baseline-aligned row before the annotation. The row uses a 12px gap; domains take at most 44% of the width and truncate with an ellipsis when needed. Hover or keyboard focus reveals the thumbnail's small preview action. Coarse pointers show that action continuously. Title links underline and use accent ink on hover or focus; their external-link arrow appears in those states and remains visible on coarse pointers.

Use authentic source images or captured pages. A readable text fallback appears when imagery is absent or fails; source links remain available. Only one inline preview opens at once, within its section above the grid. Its default two tracks use a 1.15fr/1fr ratio, 28px gap, and 24px padding. It stacks at 841–999px and on phones; phones use 20px padding.

A valid expanded image hides its fallback. The panel places its title and right-aligned domain in the same baseline-aligned heading row before the full description, then supplies the source action and related links when present. The expanded domain takes at most 44% of the row and can wrap. Keyboard opening focuses Close; Close or Escape returns focus to the thumbnail. No focus trap is used. Category changes and search close the preview.

### Reading pages

Index preserves the README’s resource-group content, order, lists, and links. Resource groups are selected from Markdown structure using the same category identities as the gallery. The README title, introduction, table of contents, and separators are excluded. Added heading anchors support navigation. Paragraph spacing and generous heading separation support the 72ch reading column. Links use the accent; hover strengthens their underline. About uses the same reading treatment for the README introduction paragraphs, preserving inline formatting without a count or separately copied description.

## Do's and Don'ts

### Do:

- **Do** use Grove's sage surfaces, green actions, Manrope, and shared corner radius in both appearances.
- **Do** preserve original categories, resource order, authentic previews, and inline inspection.
- **Do** use the same header and category sidebar across gallery, Index, and About.
- **Do** preserve the README’s resource content on Index and its introduction on About, and keep source links available when images fail.
- **Do** support native links, keyboard focus, readable fallbacks, and the persisted appearance preference.

### Don't:

- **Don't** add alternative surface radii, pills, circular controls, or decorative cards around resources.
- **Don't** introduce serif display type, ornamental monospace metadata, shadows, or grid entrance animations.
- **Don't** replace original categories with abstract labels, invented metaphors, or a marketing hero.
- **Don't** restore the removed footer, header descriptor, or raw README sidebar link.
