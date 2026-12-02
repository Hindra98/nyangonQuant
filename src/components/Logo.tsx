export function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
        <rect x="4" y="18" width="6" height="10" rx="2" fill="#38bdf8" opacity=".6" />
        <rect x="13" y="11" width="6" height="17" rx="2" fill="#38bdf8" opacity=".85" />
        <rect x="22" y="3" width="6" height="25" rx="2" fill="#7dd3fc" />
      </svg>
      <span className="text-lg font-extrabold tracking-tight text-white">NyangonQuant</span>
    </span>
  );
}
