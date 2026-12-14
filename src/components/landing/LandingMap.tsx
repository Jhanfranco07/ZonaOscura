"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Map, MapControls, MapMarker, MarkerContent, type MapRef } from "@/components/ui/map";
import { cn, etiquetasEstadoReporte, etiquetasTipoProblema } from "@/lib/utils";

export type PuntoLanding = {
  id: string;
  direccion: string;
  distrito: string;
  latitud: number;
  longitud: number;
  tipoProblema: string;
  estado: string;
};

const locale = {
  "CooperativeGesturesHandler.WindowsHelpText": "Usa Ctrl + rueda para acercar el mapa",
  "CooperativeGesturesHandler.MacHelpText": "Usa ⌘ + rueda para acercar el mapa",
  "CooperativeGesturesHandler.MobileHelpText": "Usa dos dedos para mover el mapa"
};

export function LandingMap({ puntos }: { puntos: PuntoLanding[] }) {
  const mapRef = useRef<MapRef>(null);
  const [activo, setActivo] = useState(puntos[0]?.id);

  function elegir(punto: PuntoLanding) {
    setActivo(punto.id);
    mapRef.current?.flyTo({ center: [punto.longitud, punto.latitud], zoom: 13.5, duration: 1200 });
  }

  return (
    <div className="grid overflow-hidden rounded-2xl bg-[#1b2b52] lg:grid-cols-[380px_1fr]">
      <ul className="order-2 divide-y divide-white/10 lg:order-1 lg:max-h-[540px] lg:overflow-y-auto">
        {puntos.map((punto) => {
          const seleccionado = punto.id === activo;
          return (
            <li key={punto.id} className={cn("transition-colors", seleccionado ? "bg-white/10" : "hover:bg-white/5")}>
              <button
                type="button"
                aria-pressed={seleccionado}
                onClick={() => elegir(punto)}
                className="flex w-full items-start gap-3 px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber-300"
              >
                <Punto atendido={punto.estado === "ATENDIDO"} className="mt-1.5" />
                <span className="min-w-0">
                  <span className="block font-semibold text-white">{punto.direccion}</span>
                  <span className="mt-0.5 block text-[14px] text-blue-100/80">
                    {punto.distrito}. {etiquetasTipoProblema[punto.tipoProblema]}.
                  </span>
                </span>
              </button>
              {seleccionado ? (
                <div className="flex items-center justify-between gap-3 px-5 pb-4 pl-[47px] text-[14px]">
                  <span className="text-blue-100">{etiquetasEstadoReporte[punto.estado]}</span>
                  <Link href={`/reportes/${punto.id}`} className="font-semibold text-amber-300 underline-offset-4 hover:underline">
                    Ver reporte
                  </Link>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      <div className="relative order-1 h-[360px] lg:order-2 lg:h-[540px]">
        <Map ref={mapRef} center={[-76.95, -12.12]} zoom={10.1} theme="dark" cooperativeGestures locale={locale}>
          <MapControls position="top-right" showZoom className="text-primary" />
          {puntos.map((punto) => (
            <MapMarker key={punto.id} longitude={punto.longitud} latitude={punto.latitud} onClick={() => elegir(punto)}>
              <MarkerContent>
                <span className={cn("grid h-9 w-9 place-items-center rounded-full transition-colors", punto.id === activo && "bg-white/25 ring-2 ring-white")}>
                  <Punto atendido={punto.estado === "ATENDIDO"} />
                </span>
              </MarkerContent>
            </MapMarker>
          ))}
        </Map>
        <div className="pointer-events-none absolute bottom-3 left-3 flex gap-4 rounded-lg bg-[#101c3a]/90 px-3 py-2 text-[13px] text-white">
          <span className="flex items-center gap-2">
            <Punto /> Sin resolver
          </span>
          <span className="flex items-center gap-2">
            <Punto atendido /> Con luz
          </span>
        </div>
      </div>
    </div>
  );
}

function Punto({ atendido = false, className }: { atendido?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "h-3.5 w-3.5 shrink-0 rounded-full border-2",
        atendido ? "border-amber-100 bg-amber-300 shadow-[0_0_14px_4px_rgba(252,211,77,0.6)]" : "border-[#ff8f7d] bg-[#101c3a]",
        className
      )}
    />
  );
}
