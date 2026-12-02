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
  url: (import.meta.env.VITE_API_URL as string | undefined) ?? "https://api.nyangonquant.com/market",
  refreshMs: Math.max(15, Number(import.meta.env.VITE_REFRESH_SECONDS) || 60) * 1000,
  timeoutMs: 10_000,
};
