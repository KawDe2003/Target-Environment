export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  micro: 0.18,
  ui: 0.35,
  page: 0.4,
  enter: 0.68,
  heroImage: 1.6,
  marquee: 40,
} as const;

export const DISTANCE = {
  pageRise: 12,
  rise: 16,
} as const;

export const STAGGER = {
  mobileLink: 0.04,
  choreography: 0.06,
  serviceCard: 0.07,
  heroLine: 0.08,
} as const;

export const VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

/** Tiny 8x6 mint-tinted SVG blur placeholder for next/image */
export const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOCIgaGVpZ2h0PSI2IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjYiIGZpbGw9IiNFQUY2RjIiLz48L3N2Zz4=";
