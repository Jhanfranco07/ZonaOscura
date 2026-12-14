"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/panel", label: "Resumen", icon: "home" },
  { href: "/mapa", label: "Mapa de zonas", icon: "map" },
  { href: "/reportes/nuevo", label: "Nuevo reporte", icon: "add_circle" },
  { href: "/reportes", label: "Reportes", icon: "description" },
  { href: "/municipal/historial", label: "Historial atendido", icon: "history" },
  { href: "/municipal", label: "Panel municipal", icon: "admin_panel_settings" },
  { href: "/municipal/prioridades", label: "Prioridades", icon: "priority_high" },
  { href: "/municipal/informes", label: "Informes", icon: "assessment" }
];

function isActive(pathname: string, href: string) {
  if (href === "/municipal") return pathname === "/municipal";
  if (href === "/reportes/nuevo") return pathname === "/reportes/nuevo";
  if (href === "/reportes") {
    return pathname === "/reportes" || /^\/reportes\/(?!nuevo|mis-reportes)([^/]+)$/.test(pathname);
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    navItems.forEach((item) => router.prefetch(item.href));
  }, [router]);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  return (
    <aside className="theme-sidebar fixed left-0 top-0 z-20 hidden h-full w-[250px] flex-col gap-sm bg-[#13234a] p-md text-white lg:flex">
      <Link href="/" aria-label="ZonaOscura, ir a la portada" className="mb-lg px-xs pt-xs text-white">
        <Logo />
      </Link>

      <nav className="flex flex-1 flex-col gap-xs overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(pathname, item.href);
          const pending = pendingHref === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch
              onClick={() => {
                if (!active) setPendingHref(item.href);
              }}
              className={cn(
                "flex items-center gap-md rounded-lg px-md py-sm text-[15px] transition-colors",
                active || pending
                  ? "bg-amber-400 font-semibold text-primary"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
              )}
            >
              <span className={cn("material-symbols-outlined", (active || pending) && "fill")}>
                {pending ? "hourglass_top" : item.icon}
              </span>
              <span>{pending ? "Cargando..." : item.label}</span>
            </Link>
          );
        })}
      </nav>

      <Link href="/" className="mt-auto flex items-center gap-sm rounded-lg px-md py-sm text-[14px] text-blue-100 hover:bg-white/10 hover:text-white">
        <span aria-hidden className="material-symbols-outlined text-[20px]">arrow_back</span>
        Volver a la portada
      </Link>
    </aside>
  );
}
