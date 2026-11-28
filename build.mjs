import {mkdir, readFile, writeFile} from "node:fs/promises";

const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/demo/": ["demo/index.html", "text/html; charset=utf-8"],
  "/config.js": ["config.js", "text/javascript; charset=utf-8"],
  "/vendor/elevenlabs-client.min.js": ["vendor/elevenlabs-client.min.js", "text/javascript; charset=utf-8"],
};

const assets = Object.fromEntries(await Promise.all(
  Object.entries(files).map(async ([route, [file, type]]) => {
    const body = await readFile(new URL(`public/${file}`, import.meta.url), "utf8");
    return [route, {body, type}];
  }),
));

const worker = await readFile(new URL("worker.js", import.meta.url), "utf8");
await mkdir(new URL("dist/server/", import.meta.url), {recursive: true});
await writeFile(
  new URL("dist/server/index.js", import.meta.url),
  `const assets = ${JSON.stringify(assets)};\n${worker}`,
);
