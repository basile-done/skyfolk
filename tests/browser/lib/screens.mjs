// The screen sizes the browser suites run at beyond 1280 and 390 px
// (docs/DECISIONS.md, "Tests"): screens.test.mjs on the plain mock,
// demo-screens.test.mjs on the demo look. A plain module, so a suite imports it without running
// another suite's tests.
// The viewports (CSS px) and device pixel ratios, by kind of screen.
export const SCREENS = [
  { name: "phone", width: 390, height: 844, scale: 3 },
  { name: "tablet portrait", width: 768, height: 1024, scale: 2 },
  { name: "tablet landscape", width: 1024, height: 768, scale: 2 },
  { name: "table-top 720 portrait", width: 720, height: 1280, scale: 1 },
  { name: "table-top 720 landscape", width: 1280, height: 720, scale: 1 },
  { name: "table-top 1080 portrait", width: 1080, height: 1920, scale: 1 },
  { name: "desktop 1440", width: 1440, height: 900, scale: 1 },
  { name: "desktop 1080p", width: 1920, height: 1080, scale: 1 },
  { name: "4K scaled 150%", width: 2560, height: 1440, scale: 1.5 },
  { name: "4K", width: 3840, height: 2160, scale: 1 },
  { name: "6K", width: 6016, height: 3384, scale: 1 },
];
