import { useEffect, useState, type ReactNode } from "react";
import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import { useI18n } from "../lib/i18n";
import { Logo } from "./Logo";

const I = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const links: { to: string; key: "nav.home" | "nav.dashboard" | "nav.tech" | "nav.about" | "nav.contact"; icon: ReactNode }[] = [
  { to: "/", key: "nav.home", icon: <I d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" /> },
  { to: "/market-dashboard", key: "nav.dashboard", icon: <I d="M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z" /> },
  { to: "/technology", key: "nav.tech", icon: <I d="M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2M7 5h10v14H7zM10 10h4v4h-4z" /> },
  { to: "/about", key: "nav.about", icon: <I d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5M12 8h.01" /> },
  { to: "/contact", key: "nav.contact", icon: <I d="M3 6h18v12H3zM3 7l9 7 9-7" /> },
];

export function Layout() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const [prev, setPrev] = useState(pathname);
  if (prev !== pathname) { setPrev(pathname); setOpen(false); }
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-sky-brand focus:px-3 focus:py-2 focus:text-night-950">Skip to content</a>

      {/* Barre mobile */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/5 bg-night-950/90 px-4 backdrop-blur lg:hidden">
        <Link to="/" aria-label="NyangonQuant"><Logo className="h-7" /></Link>
        <button className="rounded-lg border border-white/10 px-3 py-1.5 text-sm" aria-expanded={open} aria-controls="sidebar" onClick={() => setOpen(true)}>{t("nav.menu")}</button>
      </div>
      {open && <button aria-label={t("nav.close")} className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Sidebar gauche */}
      <aside id="sidebar" className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/5 bg-night-900 px-3 py-5 transition-transform duration-200 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <Link to="/" aria-label="NyangonQuant" className="mb-8 px-3"><Logo /></Link>
        <nav aria-label="Principal" className="flex flex-1 flex-col gap-1">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${isActive ? "bg-sky-brand/15 text-white ring-1 ring-sky-brand/30" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>
              {l.icon}{t(l.key)}
            </NavLink>
          ))}
        </nav>
        <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} className="mx-3 mt-4 self-start rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-sky-brand/50">{lang === "fr" ? "English" : "Français"}</button>
      </aside>

      <div className="lg:pl-64">
        <main id="main"><Outlet /></main>
        <footer className="mt-20 border-t border-white/5">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md">{t("foot.note")}</p>
            <p>© {new Date().getFullYear()} NyangonQuant</p>
          </div>
        </footer>
      </div>
    </>
  );
}
