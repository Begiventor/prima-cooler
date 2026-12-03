export const ROUTES = {
  home: "/",
  refrigerator: "/kulkas",
  services: "/layanan",
  serviceDetail: (slug: string) => `/layanan/${slug}`,
} as const;
