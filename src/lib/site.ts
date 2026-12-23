import { TelegramIcon, TikTokIcon, XIcon } from "../components/HIcon";

// Configuration centrale : modifiez ici les liens, l'adresse du site et de l'API.
export const SITE = {
  url: (import.meta.env.VITE_SITE_URL as string | undefined) ?? "https://nyangonquant.com",
  email: "nyangon.marius@gmail.com",
  socials: [
    { name: "@regine_mengue", href: "https://x.com/regine_mengue", title:"Contacter Regine Mengue", icon: XIcon },
    { name: "Communauté NGI-fr", href: "https://t.me/+7VvnFqP5-TFiODk6", title:"Communauté NGI-fr", icon: TelegramIcon },
    { name: "@ngianalyse", href: "https://www.tiktok.com/@ngianalyse", title:"Suivre NGI Analyse", icon: TikTokIcon },
  ],
};

export const API = {
  // Le navigateur n'appelle jamais l'API directement : il passe par le relais /api (clé côté serveur).
  mock: import.meta.env.VITE_USE_MOCK === "true",
  refreshMs: Math.max(15, Number(import.meta.env.VITE_REFRESH_SECONDS) || 60) * 1000,
  timeoutMs: 10_000,
};
