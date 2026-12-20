# The website

The site is a static catalog generated from [README.md](README.md). Keep curating the README; do not maintain a second resource list or image mapping.

## Run locally

Use Node.js 22 or newer:

```sh
npm ci
npm run setup:browsers
npm run dev
```

Open the printed local URL. The development server watches the README and `site/`, rebuilds, and reloads the browser. It serves cached previews immediately, then discovers missing or stale previews in the background. If a preview fails, the link remains usable.

## Add a resource

Add a list item under an existing `##` group and `###` category. All of these work:

```markdown
- https://example.org/
- [A useful resource](https://example.org/)
- [A useful resource](https://example.org/) - Your own annotation.
```

The website preserves heading names, category order, resource order, and supplied annotations. Bare URLs get their title and description from source metadata when available. Nested “see also” links are shown in the expanded preview instead of becoming duplicate gallery entries. A new `##` / `###` section with resource links becomes navigation automatically.

## Automatic previews

The build reads Open Graph, Twitter Card, and standard image metadata from each new or stale URL. Original images load from the source. When there is no usable image, Playwright captures the page. If the source is inaccessible, the card uses a text fallback. For a site that blocks automated visitors but publishes a share image, `previews.json` maps the README link to that image. The build uses an entry only when it finds no preview itself, and it logs entries that are no longer needed. The build log lists each link with a text fallback and the reason from each step, so a failure is visible in the GitHub Actions log too. No API key or paid preview provider is needed.

The ignored `.cache/previews/` directory stores metadata and generated screenshots. Successful previews are reused for 30 days; failed requests are retried after a day. A failed refresh preserves the last successful preview. GitHub Actions restores and saves this cache between runs. Only screenshots referenced by current README URLs are copied into `dist/previews/` for publication; no generated files need to be committed.

```sh
npm run build                 # Discover new/stale previews, produce dist/
npm run build -- --offline    # Build with cached previews, without network requests
npm run previews:refresh      # Force discovery again
npm run preview              # Serve the built dist/ locally
npm test                     # Markdown, metadata, and cache behavior
npm run test:browser          # Browser behavior and responsive checks against dist/
```

Screenshot capture needs Chromium (`npm run setup:browsers`). Without it, metadata previews and the site still build; missing captures use text fallbacks. Screenshots are static captures, so cookie notices or the source's loading state can appear. Some sources block automation or image hotlinking. The frontend also falls back gracefully if a remote image breaks later.

Captures run with the Chromium sandbox on, because the build visits third-party pages. Playwright turns the sandbox off by default. Its bundled Chromium can also lag behind Chrome security releases. To capture with a current Chromium-based browser, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`, for example `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/Applications/Helium.app/Contents/MacOS/Helium npm run previews:refresh`. Playwright uses a temporary profile, so your browser profile is not touched.

## Publish later with GitHub Pages

The included workflow has not been run or published by this local work. When ready:

1. In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. The workflow is already included; skip GitHub's suggested starter templates.
2. When ready to publish, commit and push the website source files, package lockfile, and `.github/workflows/pages.yml` to `main`. Keep `node_modules/`, `.cache/`, and `dist/` ignored.
3. Open **Actions → Build and publish the catalog** and wait for the build and deployment to succeed. If needed, start it with **Run workflow** on `main`.
4. Open the deployment URL from that run or **Settings → Pages**. No separate server, `gh-pages` branch, or manually uploaded output is needed.

After setup, changes to the README trigger discovery, a static build, and deployment automatically. Pull requests run tests and an offline build; their new URLs are not visited. To force a refresh later, run the workflow manually with **Refresh cached previews** checked. There is no scheduled job.

For this repository the default project URL is `https://drameater.github.io/off-syllabus/`. The output uses relative asset URLs and hash navigation, so it works under that project path or a custom domain without rewriting routes. Hosting is free for a public repository on GitHub Free; standard GitHub-hosted Actions runners are also free for public repositories. Private repositories depend on your GitHub plan and Actions allowance.

## Source layout

- `site/`: HTML template, CSS, JavaScript, and favicon.
- `scripts/catalog.mjs`: Markdown parsing and resource identities.
- `scripts/previews.mjs`: metadata discovery, screenshot fallback, and cache policy.
- `scripts/build.mjs`: shared page generation and bundled self-hosted Manrope.
- `scripts/readme.mjs`: Markdown-based selection of resource sections for Index and introductory paragraphs for About.
- `.github/workflows/pages.yml`: checks, preview caching, and future Pages deployment.

Font licenses are copied into `dist/fonts/`. The source images and captured websites belong to their respective publishers; every card links to its source.

The gallery is at `/`, the resource index at `/index/`, and the README's introductory project description at `/about/`. Index is derived from the Markdown heading hierarchy and resource lists; it excludes the README title, introduction, table of contents, and separator rules. About renders the introductory paragraphs, preserving their Markdown formatting. Neither page requires a second content copy. All three share the Grove header and appearance control. Header search on Index or About submits to the gallery; gallery search filters immediately. The README remains unchanged. The temporary design comparison controls and assets have been removed.
