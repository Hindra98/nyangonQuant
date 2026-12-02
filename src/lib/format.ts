import type { Lang } from "./i18n";

export const fmt = (n: number | null, digits: number, lang: Lang, signed = false) =>
  n === null ? "—" : new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits, signDisplay: signed ? "exceptZero" : "auto" }).format(n);

export const fmtDate = (iso: string | null, lang: Lang) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(d) + " UTC";
};

/** Couleur d'un état/régime : purement visuelle, la valeur affichée est celle de l'API. */
export const tone = (v: string | null): "up" | "down" | "warn" | "neutral" => {
  const s = (v ?? "").toUpperCase();
  if (["EXPANSION", "BULLISH"].includes(s)) return "up";
  if (["WEAKENING", "BEARISH"].includes(s)) return "down";
  if (["DIVERGENCE"].includes(s)) return "warn";
  return "neutral";
};
export const toneClass = { up: "text-up bg-up/10 border-up/30", down: "text-down bg-down/10 border-down/30", warn: "text-warn bg-warn/10 border-warn/30", neutral: "text-sky-brand bg-sky-brand/10 border-sky-brand/30" } as const;
