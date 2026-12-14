import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { UserChip } from "@/components/layout/UserChip";

export function Header() {
  return (
    <header className="theme-header sticky top-0 z-10 hidden h-[72px] w-full shrink-0 items-center justify-between gap-lg border-b border-slate-200 bg-white/95 px-xl backdrop-blur lg:flex">
      <form action="/reportes" role="search" className="relative w-full max-w-md">
        <span aria-hidden className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-slate-500">
          search
        </span>
        <input
          name="q"
          aria-label="Buscar reportes"
          className="theme-control w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-md text-[15px] focus:border-safety-blue focus:outline-none focus:ring-2 focus:ring-blue-100"
          placeholder="Buscar por código, calle o distrito"
        />
      </form>
      <div className="flex items-center gap-md">
        <ThemeToggle />
        <UserChip />
      </div>
    </header>
  );
}
