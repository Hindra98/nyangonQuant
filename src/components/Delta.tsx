import { useI18n } from "../lib/i18n";
import { fmt } from "../lib/format";

export function Delta({ value, digits = 4, suffix = "" }: { value: number | null; digits?: number; suffix?: string }) {
  const { lang } = useI18n();
  if (value === null) return <span className="text-slate-500">—</span>;
  const cls = value > 0 ? "text-up" : value < 0 ? "text-down" : "text-slate-400";
  const arrow = value > 0 ? "▲" : value < 0 ? "▼" : "■";
  return <span className={`font-semibold ${cls}`}><span aria-hidden="true">{arrow} </span>{fmt(value, digits, lang, true)}{suffix}</span>;
}
