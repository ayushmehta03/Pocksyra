// Draws every app icon from lib/logo.ts. Run from client/ after changing the logo:
//   npm run icons
// Needs `rsvg-convert` (librsvg) on the machine. The PNGs are committed, so the build never needs it.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { badgeSvg, logoInner, logoSvg } from "../lib/logo.ts";
import { SPLASH_BG, SPLASH_LOGO_CSS, SPLASH_SCREENS, splashFile } from "../lib/splash.ts";

mkdirSync("public/icons", { recursive: true });

function png(svg: string, px: number, out: string) {
  const tmp = `${out}.svg`;
  writeFileSync(tmp, svg);
  execFileSync("rsvg-convert", ["-w", String(px), "-h", String(px), tmp, "-o", out]);
  execFileSync("rm", ["-f", tmp]);
  console.log("wrote", out);
}

// iPhone and iPad startup images: the logo centred on the night background.
mkdirSync("public/splash", { recursive: true });
for (const s of SPLASH_SCREENS) {
  const w = s.w * s.dpr;
  const h = s.h * s.dpr;
  const logo = SPLASH_LOGO_CSS * s.dpr;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<rect width="${w}" height="${h}" fill="${SPLASH_BG}"/>` +
    `<g transform="translate(${(w - logo) / 2} ${(h - logo) / 2}) scale(${logo / 512})">${logoInner("pk")}</g>` +
    `</svg>`;
  const out = `public${splashFile(s)}`;
  writeFileSync(`${out}.svg`, svg);
  execFileSync("rsvg-convert", ["-w", String(w), "-h", String(h), `${out}.svg`, "-o", out]);
  execFileSync("rm", ["-f", `${out}.svg`]);
}
console.log("wrote", SPLASH_SCREENS.length, "startup images");

png(logoSvg(192), 192, "public/icons/icon-192.png");
png(logoSvg(512), 512, "public/icons/icon-512.png");
png(logoSvg(512, true), 512, "public/icons/maskable-512.png");
png(badgeSvg(96), 96, "public/icons/badge-96.png");
// Next.js picks these two up by file name.
png(logoSvg(180, true), 180, "app/apple-icon.png"); // iOS rounds the corners itself
png(logoSvg(64), 64, "app/icon.png");
writeFileSync("app/icon.svg", logoSvg(512));
console.log("wrote app/icon.svg");
