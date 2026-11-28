// iPhones and iPads show a blank screen between tapping the home-screen icon and the page loading,
// unless the page provides a "startup image" for that exact screen size. These are those sizes.
// Each image is the logo centred on the night background, at the same size and place as the logo
// on the in-app launch screen, so the hand-over from one to the other is seamless.

/** How wide the logo is on the launch screen, in CSS pixels. */
export const SPLASH_LOGO_CSS = 112;
/** The night background colour (same as --page in night mode and the manifest background). */
export const SPLASH_BG = "#09090b";

export type SplashScreen = { w: number; h: number; dpr: number };

/** Portrait screens in CSS pixels, with their pixel ratio. */
export const SPLASH_SCREENS: SplashScreen[] = [
  { w: 375, h: 667, dpr: 2 }, // iPhone SE, 8
  { w: 414, h: 736, dpr: 3 }, // iPhone 8 Plus
  { w: 375, h: 812, dpr: 3 }, // iPhone X, XS, 11 Pro, 12 mini, 13 mini
  { w: 414, h: 896, dpr: 2 }, // iPhone XR, 11
  { w: 414, h: 896, dpr: 3 }, // iPhone XS Max, 11 Pro Max
  { w: 360, h: 780, dpr: 3 }, // older mini sizes
  { w: 390, h: 844, dpr: 3 }, // iPhone 12, 13, 14
  { w: 428, h: 926, dpr: 3 }, // iPhone 12 Pro Max, 13 Pro Max, 14 Plus
  { w: 393, h: 852, dpr: 3 }, // iPhone 14 Pro, 15, 15 Pro, 16
  { w: 430, h: 932, dpr: 3 }, // iPhone 14 Pro Max, 15 Plus, 15 Pro Max, 16 Plus
  { w: 402, h: 874, dpr: 3 }, // iPhone 16 Pro
  { w: 440, h: 956, dpr: 3 }, // iPhone 16 Pro Max
  { w: 768, h: 1024, dpr: 2 }, // iPad 9.7"
  { w: 834, h: 1112, dpr: 2 }, // iPad 10.5"
  { w: 820, h: 1180, dpr: 2 }, // iPad 10.9"
  { w: 834, h: 1194, dpr: 2 }, // iPad 11"
  { w: 1024, h: 1366, dpr: 2 }, // iPad 12.9"
];

export const splashFile = (s: SplashScreen) => `/splash/${s.w * s.dpr}x${s.h * s.dpr}-${s.dpr}x.png`;

export const splashMedia = (s: SplashScreen) =>
  `(device-width: ${s.w}px) and (device-height: ${s.h}px) and (-webkit-device-pixel-ratio: ${s.dpr}) and (orientation: portrait)`;
