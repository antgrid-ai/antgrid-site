import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";
import blogMarkdown from "./scripts/blog-markdown.mjs";
import { satteri } from "@astrojs/markdown-satteri";

// The local provider pointed at the installed @fontsource packages,
// not fontProviders.fontsource(): the hosted provider fetches at build time, so
// a cold CI build would need network and the exact bytes could move under us
// between releases. Reading the npm packages keeps the fonts lockfile-pinned and
// the build offline, while still getting what the API is actually here for —
// metric-matched fallbacks and preload generated from each font's own metrics
// instead of the numbers we used to measure by hand.
//
// Only the latin subset is registered. The other subsets these packages ship
// (cyrillic, greek, vietnamese, latin-ext) were never referenced by any page and
// only widened the emitted CSS.

// font-display stays at the default "swap". "block" was tried and reverted: it
// hides the text rather than substituting it, and because this page's above-fold
// content is almost entirely type, nothing contentful paints until the woff2
// lands — measured first paint moved to 318ms on fast 4G and 1328ms on slow 4G,
// turning a font problem into an FCP regression and a visibly empty page.
//
// The stand-in is chosen below instead. Two things about how Astro picks it, both
// load-bearing and neither obvious (`core/optimize-fallbacks.js`):
//
//  1. Only the LAST entry is read, and only if it is a CSS generic. It is expanded
//     through a fixed table of the seven system faces Astro carries metrics for;
//     every earlier entry is ignored for matching. So a list ending in "sans-serif"
//     metric-matches Arial no matter what precedes it.
//  2. The generated faces are PREPENDED to the list. They therefore win over the
//     real families named after them — which is why naming Consolas did nothing
//     while a "fallback: Courier New" face sat in front of it.
const variant = (pkg, file, weight, stretch) => ({
  weight,
  style: "normal",
  ...(stretch ? { stretch } : {}),
  src: [`./node_modules/@fontsource-variable/${pkg}/files/${file}`],
});

// IBM Plex, the app's own face, ships as one file per weight. The drawn window
// uses two of them.
const plex = (pkg) =>
  ["400", "600"].map((weight) => ({
    weight,
    style: "normal",
    src: [`./node_modules/@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff2`],
  }));

const fonts = [
  // "system-ui", not "sans-serif": it expands to five faces rather than one, so each
  // platform metric-matches its own UI font (Segoe UI here, BlinkMacSystemFont on
  // macOS, Roboto on Android) instead of every platform getting Arial. Those are
  // near-neighbours of Inter and Archivo, so the substitution reads as a weight
  // shift rather than a different typeface.
  {
    provider: fontProviders.local(),
    name: "Inter Variable",
    cssVariable: "--font-inter",
    fallbacks: ["Segoe UI", "Helvetica Neue", "Arial", "system-ui"],
    options: { variants: [variant("inter", "inter-latin-wght-normal.woff2", "100 900")] },
  },
  {
    provider: fontProviders.local(),
    name: "Archivo Variable",
    cssVariable: "--font-archivo",
    fallbacks: ["Segoe UI", "Helvetica Neue", "Arial", "system-ui"],
    // The two-axis file, not the weight-only one: the display face is set
    // condensed (`--font-display--font-variation-settings` in global.css), and
    // the wdth axis only exists in this build of the font. `stretch` declares
    // the axis range on the @font-face so the browser does not synthesise or
    // reject the width.
    options: { variants: [variant("archivo", "archivo-latin-wdth-normal.woff2", "100 900", "62% 125%")] },
  },
  // Deliberately NOT terminated with a generic, which suppresses metric matching
  // entirely for this family. Both mono generics map to Courier New alone, and a
  // thin typewriter face standing in for JetBrains Mono was the harshest swap on
  // the page. Trading it for an unmatched Consolas/SF Mono — right texture, width
  // off by a hair — is the better deal at the sizes mono appears here (eyebrow,
  // beta pill, the drawn terminal); measured CLS across the swap is 0.003.
  {
    provider: fontProviders.local(),
    name: "JetBrains Mono Variable",
    cssVariable: "--font-jetbrains",
    fallbacks: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "Liberation Mono", "DejaVu Sans Mono"],
    options: { variants: [variant("jetbrains-mono", "jetbrains-mono-latin-wght-normal.woff2", "100 800")] },
  },
  // The next two are for the drawn app window only (--font-ab-* in global.css),
  // so Base.astro declares them without preload: a page that draws no window
  // never requests them. Fallbacks follow the two rules above.
  {
    provider: fontProviders.local(),
    name: "IBM Plex Sans",
    cssVariable: "--font-plex-sans",
    fallbacks: ["Segoe UI", "Helvetica Neue", "Arial", "system-ui"],
    options: { variants: plex("ibm-plex-sans") },
  },
  {
    provider: fontProviders.local(),
    name: "IBM Plex Mono",
    cssVariable: "--font-plex-mono",
    fallbacks: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "Liberation Mono", "DejaVu Sans Mono"],
    options: { variants: plex("ibm-plex-mono") },
  },
];

// PUBLIC_SITE_URL kept in lockstep with Seo's PUBLIC_SITE_URL so canonical and sitemap never diverge.
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? "https://antgrid.ai",
  markdown: { processor: satteri({ features: { rawHtml: true }, hastPlugins: [blogMarkdown] }) },
  // There is no ClientRouter here, so every navigation is a full document load.
  // `hover` buys the one that matters back: the download CTAs are deliberate,
  // aimed clicks, and the page is fetched while the pointer is still travelling.
  // prefetchAll rather than per-link opt-in because the site is nine pages —
  // tagging them individually is a list that goes stale, not a saving.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  fonts,
  vite: { plugins: [tailwindcss()] },
  integrations: [
    // simple-icons is named explicitly because astro-icon otherwise assigns an
    // installed collection `["*"]` and inlines the whole pack into the build's
    // virtual module — 3,700 icons and ~4.7MB of source, to draw five brand
    // marks in Compat.astro and the Claude one the app window shows. (Claude
    // Code and Mistral AI moved to src/icons/ with a tightened viewBox — the
    // simple-icons originals letterbox short of the full 24x24, so they render
    // smaller than their siblings.) carbon, the app's own set, is named for the
    // same reason: 2,800 icons for the handful inside the drawn window
    // (src/components/shell/). Collections left unnamed (tabler) keep `*`.
    icon({
      include: {
        carbon: [
          "add",
          "arrow-left",
          "arrow-right",
          "arrow-up",
          "attachment",
          "branch",
          "calendar",
          "cell-tower",
          "chevron-down",
          "chevron-left",
          "chevron-right",
          "chevron-up",
          "close",
          "document",
          "folder",
          "idea",
          "list-bulleted",
          "maximize",
          "open-panel-filled-left",
          "open-panel-filled-right",
          "open-panel-left",
          "open-panel-right",
          "overflow-menu-vertical",
          "renew",
          "screen",
          "search",
          "send-alt",
          "settings",
          "subtract",
          "terminal",
          "undo",
          "user",
          "workspace",
        ],
        "simple-icons": [
          "claude",
          "openai",
          "opencode",
          "cursor",
          "githubcopilot",
          "kimi",
        ],
      },
    }),
    // og-card carries robots=noindex — it is the screenshot source for the
    // social card — and a sitemap that submits a noindex URL is a conflict
    // Search Console reports rather than ignores. /download is deliberately NOT
    // excluded: it is the site's only addressable download URL and the one page
    // a "antgrid download" search should be able to land on.
    sitemap({ filter: (page) => !page.includes("/og-card") }),
  ],
});
