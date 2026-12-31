// Renders the app into dist/index.html, so the page shows before JavaScript runs.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const indexPath = `${root}dist/index.html`;
const ssrDir = `${root}dist-ssr`;

const { render } = await import(`${ssrDir}/entry-server.js`);
const template = await readFile(indexPath, "utf8");

for (const marker of ["<!--app-html-->", '<html lang="en">']) {
  if (!template.includes(marker)) throw new Error(`dist/index.html is missing ${marker}`);
}

const html = template
  .replace('<html lang="en">', `<html lang="en" data-built="${Date.now()}">`)
  .replace("<!--app-html-->", () => render());
await writeFile(indexPath, html);
await rm(ssrDir, { recursive: true, force: true });

console.log(`Prerendered dist/index.html (${Math.round(html.length / 1024)} kB)`);
