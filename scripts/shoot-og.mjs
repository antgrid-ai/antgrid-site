// Plain .mjs on plain node: Playwright's chromium.launch() hangs under Bun on
// Windows, and .ts under node needs 22.6+ type stripping — this needs neither.
// Runs against `astro preview` or `astro dev`; set OG_URL when the port differs.
import { chromium } from "@playwright/test";

const url = process.env.OG_URL ?? "http://localhost:4321/og-card";
const browser = await chromium.launch();
// colorScheme: Playwright emulates a light OS by default and the site follows
// the OS. The card page pins itself dark too; this is the belt to that brace.
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  colorScheme: "dark",
});
// "load", not "networkidle": the dev server's HMR socket can keep the latter
// from settling, and the page has no script whose work is worth waiting for.
await page.goto(url, { waitUntil: "load" });
// Settle the self-hosted webfonts so the shot never captures fallback metrics.
await page.evaluate(() => document.fonts.ready);
// The dev server floats its toolbar over the bottom of every page it serves.
await page.locator("#og").screenshot({
  path: "public/og/orchestrator.png",
  style: "astro-dev-toolbar { display: none !important; }",
});
await browser.close();
console.log("wrote public/og/orchestrator.png");
