import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const routes = JSON.parse(await readFile(new URL("./published-routes.json", import.meta.url), "utf8"));
const output = resolve(process.argv[2] || "site/public");
const routePattern = /^\/(?:[a-z0-9-]+\/)*$/;

function outputFile(route) {
  if (!routePattern.test(route)) throw new Error(`Invalid published route: ${route}`);
  return resolve(output, route.slice(1), "index.html");
}

const missing = [];
for (const route of routes.pages) {
  const file = await stat(outputFile(route)).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
  if (!file?.isFile()) missing.push(route);
}
if (missing.length) throw new Error(`Missing published pages: ${missing.join(", ")}`);

const calendar = "/events/#upcoming-events";
const redirect = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${calendar}">
<title>Chapter Events | EAA Chapter 22</title>
<p><a href="${calendar}">View upcoming Chapter 22 events</a></p>
</html>
`;

let fallbacks = 0;
for (const route of routes.events) {
  if (!/^\/events\/[a-z0-9-]+\/$/.test(route)) throw new Error(`Invalid event route: ${route}`);
  const file = outputFile(route);
  await mkdir(dirname(file), { recursive: true });
  try {
    // Keep the full event page whenever the calendar still provides it.
    await writeFile(file, redirect, { flag: "wx" });
    fallbacks++;
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  }
}
console.log(`Protected ${routes.pages.length} published pages and ${routes.events.length} event URLs (${fallbacks} calendar fallbacks).`);
