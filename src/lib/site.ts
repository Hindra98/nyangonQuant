// Configuration centrale : modifiez ici les liens, l'adresse du site et de l'API.
export const SITE = {
  url: (import.meta.env.VITE_SITE_URL as string | undefined) ?? "https://nyangonquant.com",
  email: "contact@nyangonquant.com",
  socials: [
    { name: "X", href: "https://x.com/nyangonquant" },
    { name: "Telegram", href: "https://t.me/nyangonquant" },
    { name: "TikTok", href: "https://www.tiktok.com/@nyangonquant" },
  ],
};

export const API = {
  // Le navigateur n'appelle jamais l'API directement : il passe par le relais /api (clé côté serveur).
  mock: import.meta.env.VITE_USE_MOCK === "true",
  refreshMs: Math.max(15, Number(import.meta.env.VITE_REFRESH_SECONDS) || 60) * 1000,
  timeoutMs: 10_000,
};
