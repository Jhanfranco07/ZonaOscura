import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type KpiTone = "blue" | "amber" | "green" | "rose";

export type KpiCardProps = {
  title: string;
  value: number | string;
  description?: string;
  icon?: ReactNode;
  tone?: KpiTone;
  critical?: boolean;
};

const tonos: Record<KpiTone, string> = {
  blue: "theme-tile-blue bg-blue-50 text-blue-700",
  amber: "theme-tile-amber bg-amber-50 text-amber-600",
  green: "theme-tile-green bg-emerald-50 text-emerald-700",
  rose: "theme-tile-rose bg-rose-50 text-rose-700"
};

export function KpiCard({ title, value, description, icon, tone = "blue", critical = false }: KpiCardProps) {
  return (
    <article className="theme-surface flex flex-col rounded-xl border border-slate-200 bg-white p-md max-lg:p-[14px]">
      <div className="flex items-start justify-between gap-sm">
        <h2 className="theme-text-primary text-[15px] font-semibold leading-5 text-primary">{title}</h2>
        <span aria-hidden className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-lg", tonos[critical ? "rose" : tone])}>
          {icon}
        </span>
      </div>
      <p
        className={cn(
          "mt-sm font-titulo-principal text-[42px] font-bold leading-none tracking-[-0.02em] max-lg:text-[34px]",
          critical ? "theme-critical-text text-rose-700" : "theme-text-primary text-primary"
        )}
      >
        {value}
      </p>
      {description ? <p className="theme-text-muted mt-xs text-sm text-on-surface-variant max-lg:text-[13px]">{description}</p> : null}
    </article>
  );
}
