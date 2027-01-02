// Renders the app into dist/index.html, so the page shows before JavaScript runs,
// and writes the About page and each case study as a plain page with its own title and description.
// vercel.json (cleanUrls) serves work/tally.html as /work/tally.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const site = "https://sivesh-pb.com";
const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist`;
const indexPath = `${dist}/index.html`;
const ssrDir = `${root}dist-ssr`;

const { render, renderAbout, renderCaseStudy, about, caseStudies, profile, socialLinks } = await import(`${ssrDir}/entry-server.js`);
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

// Google rejects a profile page date that has no time and time zone.
const midnight = (day) => `${day}T00:00:00+05:30`;

async function writePage({ path, title, description, type, image, jsonLd, body }) {
  const url = `${site}${path}`;
  const page = `<!doctype html>
<html lang="en">
  <head>
    ${shared.join("\n    ")}
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:site_name" content="Sivesh PB" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:image" content="${image.url}" />
    <meta property="og:image:width" content="${image.width}" />
    <meta property="og:image:height" content="${image.height}" />
    <meta property="og:image:alt" content="${escape(image.alt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
  </head>
  <body>
    ${body}
  </body>
</html>
`;
  await writeFile(`${dist}${path}.html`, page);
  console.log(`Wrote dist${path}.html (${Math.round(page.length / 1024)} kB)`);
}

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
        datePublished: midnight(study.published),
        dateModified: midnight(study.updated),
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
  await writePage({
    path: `/work/${study.slug}`,
    title: study.title,
    description: study.description,
    type: "article",
    image: { url: image, width: 1200, height: 630, alt: study.imageAlt },
    jsonLd,
    body: renderCaseStudy(study),
  });
}

const aboutUrl = `${site}/about`;
await writePage({
  path: "/about",
  title: about.title,
  description: about.description,
  type: "profile",
  image: { url: `${site}/og-image.jpg`, width: 1200, height: 1200, alt: `${profile.fullName}, ${profile.role}` },
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${aboutUrl}#page`,
        url: aboutUrl,
        name: about.title,
        dateModified: midnight(about.updated),
        inLanguage: "en",
        mainEntity: {
          "@type": "Person",
          "@id": `${site}/#person`,
          name: profile.fullName,
          alternateName: profile.firstName,
          jobTitle: profile.role,
          description: about.description,
          url: `${site}/`,
          image: `${site}/sivesh-portrait.png`,
          sameAs: socialLinks.map(({ href }) => href).filter((href) => href.startsWith("https:")),
          worksFor: { "@type": "Organization", name: "Ideaelan" },
          alumniOf: { "@type": "CollegeOrUniversity", name: "CHRIST (Deemed to be University)" },
          affiliation: { "@type": "Organization", "@id": "https://nuential.com/#organization", name: "Nuential", url: "https://nuential.com/" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site}/` },
          { "@type": "ListItem", position: 2, name: "About", item: aboutUrl },
        ],
      },
    ],
  },
  body: renderAbout(),
});

const urls = [
  `${site}/`,
  aboutUrl,
  ...caseStudies.map((study) => `${site}/work/${study.slug}`),
];
const sitemap = await readFile(`${dist}/sitemap.xml`, "utf8");
const missing = urls.filter((url) => !sitemap.includes(`<loc>${url}</loc>`));
if (missing.length) throw new Error(`public/sitemap.xml is missing ${missing.join(", ")}`);

await rm(ssrDir, { recursive: true, force: true });
