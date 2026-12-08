import type { Plugin } from "vite";
import { SITE_CONFIG, CONTACT_LINKS, NAVIGATION_LINKS } from "./src/config/constants.ts";
import { projects } from "./src/data/projects.ts";
import { experiences } from "./src/data/experience.ts";

/**
 * Generates /llms.txt and /sitemap.xml at build time from the same data the
 * pages render, so they never drift out of date.
 */
const BASE = SITE_CONFIG.url;

const titleCase = (text: string) =>
  text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

function buildLlmsTxt() {
  const contact = CONTACT_LINKS.map(
    ({ label, href }) => `- ${label}: ${href.replace(/^mailto:/, "")}`
  ).join("\n");

  const experience = experiences
    .map((e) =>
      [
        `### ${e.role} — ${e.organization}`,
        `${titleCase(e.date)}${e.subtitle ? ` · ${e.subtitle}` : ""}`,
        "",
        e.description,
      ].join("\n")
    )
    .join("\n\n");

  const projectList = projects
    .map(
      (p) =>
        `- [${p.title}](${BASE}/projects/${p.slug}): ${p.description} Tech: ${p.tech}.`
    )
    .join("\n");

  return `# ${SITE_CONFIG.name}

> Robotics Engineering & Computer Science dual-degree student at Worcester Polytechnic Institute (WPI), expected May 2028. Works on perception, state estimation, and machine learning for robots, drones, and rockets.

This is the personal site of ${SITE_CONFIG.name}. The full résumé is at ${BASE}/resume.pdf.

## Contact

- Website: ${BASE}
${contact}
- Résumé (PDF): ${BASE}/resume.pdf

## Experience

${experience}

## Projects

${projectList}

## Pages

${NAVIGATION_LINKS.map((l) => `- [${l.label}](${BASE}${l.path === "/" ? "/" : l.path})`).join("\n")}
`;
}

function buildSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const paths = [
    ...NAVIGATION_LINKS.map((l) => l.path),
    ...projects.map((p) => `/projects/${p.slug}`),
    "/resume.pdf",
  ];
  const urls = paths
    .map(
      (path) =>
        `  <url>\n    <loc>${BASE}${path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export default function seoFiles(): Plugin {
  return {
    name: "seo-files",
    apply: "build",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "llms.txt", source: buildLlmsTxt() });
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: buildSitemap() });
    },
  };
}
