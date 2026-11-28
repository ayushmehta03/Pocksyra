import assert from "node:assert/strict";
import { test } from "node:test";
import { SPLASH_SCREENS, splashFile, splashMedia } from "./splash.ts";

test("every screen has its own image and its own media query", () => {
  const files = SPLASH_SCREENS.map(splashFile);
  const media = SPLASH_SCREENS.map(splashMedia);
  assert.equal(new Set(files).size, files.length);
  assert.equal(new Set(media).size, media.length);
});

test("image sizes are whole pixels and portrait", () => {
  for (const s of SPLASH_SCREENS) {
    assert.ok(Number.isInteger(s.w * s.dpr) && Number.isInteger(s.h * s.dpr));
    assert.ok(s.h > s.w);
  }
});

test("file names carry the pixel size", () => {
  assert.equal(splashFile({ w: 393, h: 852, dpr: 3 }), "/splash/1179x2556-3x.png");
});

test("media query matches the iOS startup-image format", () => {
  assert.equal(
    splashMedia({ w: 390, h: 844, dpr: 3 }),
    "(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: portrait)",
  );
});
