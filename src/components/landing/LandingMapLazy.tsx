"use client";

import dynamic from "next/dynamic";

export const LandingMapLazy = dynamic(() => import("./LandingMap").then((mod) => mod.LandingMap), {
  ssr: false,
  loading: () => <div className="h-[540px] rounded-2xl bg-[#1b2b52]" />
});
