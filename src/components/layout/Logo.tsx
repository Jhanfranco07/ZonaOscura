import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-titulo-principal text-[20px] font-bold leading-none", className)}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#fbbf24" />
        <path d="M9 26V10q0-4 4-4h5" fill="none" stroke="#10213f" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M16 7.5h9l-1.6 3.2h-5.8z" fill="#10213f" />
        <path d="M18 13.5h5l3.5 11h-12z" fill="#fff" opacity=".85" />
      </svg>
      <span className="pt-[3px]">ZonaOscura</span>
    </span>
  );
}
