import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(root, "github-pages");
const basePath = "/Hermann-Keller-GmbH-Schreinerei-";

const routes = [
  { path: "/", file: "index.html" },
  { path: "/impressum", file: "impressum/index.html" },
  { path: "/datenschutz", file: "datenschutz/index.html" },
];

function prefixAbsoluteAssetPaths(html) {
  return html
    .replaceAll('href="/assets/', `href="${basePath}/assets/`)
    .replaceAll('src="/assets/', `src="${basePath}/assets/`)
    .replaceAll('href="/images/', `href="${basePath}/images/`)
    .replaceAll('src="/images/', `src="${basePath}/images/`)
    .replaceAll('href="/favicon.svg"', `href="${basePath}/favicon.svg"`)
    .replaceAll('href="/file.svg"', `href="${basePath}/file.svg"`)
    .replaceAll('href="/globe.svg"', `href="${basePath}/globe.svg"`)
    .replaceAll('href="/window.svg"', `href="${basePath}/window.svg"`)
    .replaceAll('href="/impressum"', `href="${basePath}/impressum/"`)
    .replaceAll('href="/datenschutz"', `href="${basePath}/datenschutz/"`)
    .replaceAll('href="/"', `href="${basePath}/"`)
    .replaceAll("href='/assets/", `href='${basePath}/assets/`)
    .replaceAll("src='/assets/", `src='${basePath}/assets/`)
    .replaceAll("href='/images/", `href='${basePath}/images/`)
    .replaceAll("src='/images/", `src='${basePath}/images/`);
}

async function render(worker, route) {
  const response = await worker.fetch(
    new Request(`http://localhost${route.path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to render ${route.path}: ${response.status}`);
  }

  const html = prefixAbsoluteAssetPaths(await response.text());
  const target = join(outDir, route.file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await cp(join(root, "dist/client"), outDir, { recursive: true });

const workerUrl = pathToFileURL(join(root, "dist/server/index.js"));
workerUrl.searchParams.set("export", Date.now().toString());
const { default: worker } = await import(workerUrl.href);

for (const route of routes) {
  await render(worker, route);
}

const sitemapPath = join(outDir, "sitemap.xml");
const sitemap = await readFile(sitemapPath, "utf8");
await writeFile(
  sitemapPath,
  sitemap.replaceAll(
    "https://hermann-keller-gmbh-schreinerei.de",
    `https://simonzeiner.github.io${basePath}`,
  ),
);

await writeFile(join(outDir, ".nojekyll"), "");
