import type { ReactNode } from "react";
export const Page = ({ children }: { children: ReactNode }) => <div className="mx-auto max-w-7xl px-4 py-14 sm:py-20">{children}</div>;
export const PageHead = ({ h1, lead }: { h1: string; lead: string }) => (
  <header className="mb-10 max-w-2xl"><h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{h1}</h1><p className="mt-3 text-lg text-slate-400">{lead}</p></header>
);
