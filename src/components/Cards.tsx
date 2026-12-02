import type { ReactNode } from "react";
import { useI18n } from "../lib/i18n";
import { fmt, tone, toneClass } from "../lib/format";
import { Delta } from "./Delta";
import { Sparkline } from "./Sparkline";

export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <section className={`rounded-2xl border border-white/8 bg-night-900/80 p-5 ${className}`}>{children}</section>
);

export function KpiCard({ title, value, delta, suffix = "", digits, deltaDigits, spark, extra, color }: {
  title: string; value: number | null; delta: number | null; suffix?: string; digits: number; deltaDigits: number; spark?: number[]; extra?: ReactNode; color?: string;
}) {
  const { t, lang } = useI18n();
  return (
    <Card>
      <h2 className="text-sm font-semibold text-slate-400">{title}</h2>
      <p className="mt-3 text-4xl font-extrabold tracking-tight text-white">{fmt(value, digits, lang)}<span className="text-2xl text-slate-400">{suffix}</span></p>
      <p className="mt-1 text-sm text-slate-400">{t("dash.d")} : <Delta value={delta} digits={deltaDigits} suffix={suffix} /></p>
      {spark && <div className="mt-3"><Sparkline values={spark} color={color} /></div>}
      {extra && <div className="mt-3 text-sm text-slate-300">{extra}</div>}
    </Card>
  );
}

export function StateCard({ title, value }: { title: string; value: string | null }) {
  return (
    <Card>
      <h2 className="text-sm font-semibold text-slate-400">{title}</h2>
      <p className={`mt-3 inline-block rounded-xl border px-4 py-2 text-2xl font-extrabold tracking-wide ${toneClass[tone(value)]}`}>{value ?? "—"}</p>
    </Card>
  );
}
