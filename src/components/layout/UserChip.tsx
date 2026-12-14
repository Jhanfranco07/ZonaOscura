"use client";

import { getSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function UserChip() {
  const [nombre, setNombre] = useState<string | null>(null);

  useEffect(() => {
    getSession()
      .then((session) => setNombre(session?.user?.name ?? null))
      .catch(() => setNombre(null));
  }, []);

  if (nombre) return <span className="theme-text-primary text-[14px] font-semibold text-primary">{nombre}</span>;

  return (
    <Link href="/auth/login" className="rounded-lg bg-primary px-md py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1d3767]">
      Iniciar sesión
    </Link>
  );
}
