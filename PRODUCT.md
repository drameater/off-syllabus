# Off Syllabus

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Students taking computer science or cybersecurity classes who want to discover interesting tools, ideas, and hands-on side projects.

## Product Purpose

Make a manually curated resource index inviting to browse and easy to explore visually.

## Stack

Static HTML, CSS, and JavaScript with a Node.js build step. The user delegated the simplest straightforward implementation compatible with GitHub Pages. No visitor-facing backend or paid preview service.

## Operating Context

README.md is the source of truth. Its level-two headings, level-three headings, resource order, link titles, and annotations drive the website. Adding a URL beneath a category must be sufficient to publish a resource. Titles and descriptions are optional when adding a link.

## Capabilities and Constraints

- Automatically discover source preview images; capture a browser screenshot when none is usable; fall back gracefully when a source is unavailable.
- Keep original source images remote. Automatically generated screenshots belong to the build output and cache, not the tracked resource list.
- Target GitHub Pages. Work locally until the user requests publication; do not commit or push without authorization.
- Preserve the approved visual catalog's index sidebar, category hierarchy, thumbnail grid, and inline expanded preview.

## Brand Commitments

Keep the name Off Syllabus. The user selected Grove: self-hosted Manrope, sage surfaces, green accents, unframed previews, and a shared 12px corner radius wherever rounding appears. Preserve the original categories and gallery structure. Avoid serif display typography, abstract replacement categories, ornamental dashboards, gamification, and generic AI marketing styling.

The header contains search first, then Index and About navigation, appearance controls, and the GitHub repository icon. Index automatically selects the README's resource sections, excluding its title, introduction, table of contents, and separators. About automatically mirrors the README's introductory description. No footer, header descriptor, sidebar counts, or sidebar link to the raw README. Category counts align vertically with headings, and domains sit beside resource titles. Source imagery has no forced white backing at rounded edges.

## Evidence on Hand

The README contains the real curated links and descriptions. The approved visual catalog was explored in this conversation with automatically discovered images and browser captures. No invented resources, testimonials, or engagement claims.

## Product Principles

- Curate once, in the README.
- Let the resources lead the interface.
- Preserve the reader's ability to find a known resource as well as browse.
- A failed preview must not hide a useful link or stop publication.
