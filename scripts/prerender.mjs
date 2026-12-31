// Renders the app into dist/index.html, so the page shows before JavaScript runs,
// and writes each case study as a plain page with its own title and description.
// vercel.json (cleanUrls) serves work/tally.html as /work/tally.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const site = "https://sivesh-pb.com";
const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist`;
const indexPath = `${dist}/index.html`;
const ssrDir = `${root}dist-ssr`;

const { render, renderCaseStudy, caseStudies } = await import(`${ssrDir}/entry-server.js`);
const template = await readFile(indexPath, "utf8");

for (const marker of ["<!--app-html-->", '<html lang="en">']) {
  if (!template.includes(marker)) throw new Error(`dist/index.html is missing ${marker}`);
}

const html = template
  .replace('<html lang="en">', `<html lang="en" data-built="${Date.now()}">`)
  .replace("<!--app-html-->", () => render());
await writeFile(indexPath, html);
console.log(`Prerendered dist/index.html (${Math.round(html.length / 1024)} kB)`);

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The parts of the home page's <head> that every page shares: icons, viewport, fonts and CSS.
const shared = (template.match(/<(?:meta charset|meta name="(?:viewport|theme-color|author|robots)"|link)[^>]*>/g) ?? [])
  .filter((tag) => !/rel="(?:canonical|modulepreload)"|as="image"/.test(tag));
if (!shared.some((tag) => tag.includes('rel="stylesheet"'))) throw new Error("No stylesheet found in dist/index.html");

for (const study of caseStudies) {
  const url = `${site}/work/${study.slug}`;
  const image = `${site}/work/${study.slug}-card.jpg`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: study.title,
        description: study.description,
        image,
        datePublished: study.published,
        dateModified: study.updated,
        mainEntityOfPage: url,
        inLanguage: "en",
        author: { "@type": "Person", "@id": `${site}/#person`, name: "Sivesh PB", url: `${site}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site}/` },
          { "@type": "ListItem", position: 2, name: study.name, item: url },
        ],
      },
    ],
  };
  const title = escape(study.title);
  const description = escape(study.description);
  const page = `<!doctype html>
<html lang="en">
  <head>
    ${shared.join("\n    ")}
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${url}" />
    <meta property="og:site_name" content="Sivesh PB" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escape(study.imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
  </head>
  <body>
    ${renderCaseStudy(study)}
  </body>
</html>
`;
  await writeFile(`${dist}/work/${study.slug}.html`, page);
  console.log(`Wrote dist/work/${study.slug}.html (${Math.round(page.length / 1024)} kB)`);
}

const urls = [
  `${site}/`,
  ...caseStudies.map((study) => `${site}/work/${study.slug}`),
];
const sitemap = await readFile(`${dist}/sitemap.xml`, "utf8");
const missing = urls.filter((url) => !sitemap.includes(`<loc>${url}</loc>`));
if (missing.length) throw new Error(`public/sitemap.xml is missing ${missing.join(", ")}`);

await rm(ssrDir, { recursive: true, force: true });
