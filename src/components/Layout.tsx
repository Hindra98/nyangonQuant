import { useState } from "react";
import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import { useI18n } from "../lib/i18n";
import { Logo } from "./Logo";

const links = [
  { to: "/", key: "nav.home" }, { to: "/market-dashboard", key: "nav.dashboard" }, { to: "/technology", key: "nav.tech" },
  { to: "/about", key: "nav.about" }, { to: "/contact", key: "nav.contact" },
] as const;

export function Layout() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const [prev, setPrev] = useState(pathname);
  if (prev !== pathname) { setPrev(pathname); setOpen(false); }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-sky-brand focus:px-3 focus:py-2 focus:text-night-950">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-white/5 bg-night-950/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" aria-label="NyangonQuant"><Logo /></Link>
          <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? "bg-night-700/60 text-white" : "text-slate-400 hover:text-white"}`}>{t(l.key)}</NavLink>
            ))}
            <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} className="ml-2 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:border-sky-brand/50" aria-label="Language">{lang === "fr" ? "EN" : "FR"}</button>
          </nav>
          <button className="rounded-lg border border-white/10 px-3 py-2 text-sm md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{t("nav.menu")}</button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="flex flex-col gap-1 border-t border-white/5 px-4 py-3 md:hidden">
            {links.map((l) => <NavLink key={l.to} to={l.to} end className={({ isActive }) => `rounded-lg px-3 py-2.5 ${isActive ? "bg-night-700/60 text-white" : "text-slate-300"}`}>{t(l.key)}</NavLink>)}
            <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} className="mt-1 self-start rounded-lg border border-white/10 px-3 py-2 text-sm">{lang === "fr" ? "English" : "Français"}</button>
          </nav>
        )}
      </header>
      <main id="main"><Outlet /></main>
      <footer className="mt-24 border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <Logo className="h-6" />
          <p className="max-w-md">{t("foot.note")}</p>
          <p>© {new Date().getFullYear()} NyangonQuant</p>
        </div>
      </footer>
    </>
  );
}
