export const ROUTES = {
  home: "/",
  services: "/layanan",
  serviceDetail: (slug: string) => `/layanan/${slug}`,
} as const;
