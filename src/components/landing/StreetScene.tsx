"use client";

import { useEffect, useState } from "react";

const LAMPS = [60, 400, 740, 1080, 1420];
const BROKEN = 740;

const STEPS = [
  { titulo: "Esta farola está apagada", detalle: "Haz la prueba: repórtala.", boton: "Reportar farola" },
  { titulo: "Reporte enviado", detalle: "Estado: pendiente de revisión." },
  { titulo: "La municipalidad lo revisa", detalle: "Estado: en evaluación." },
  { titulo: "Cuadrilla en camino", detalle: "Estado: en proceso." },
  { titulo: "La calle vuelve a tener luz", detalle: "Estado: atendido.", boton: "Ver otra vez" }
];

// Luces de las casas en los cerros. Posiciones enteras para que servidor y cliente dibujen lo mismo.
const HILL_LIGHTS = Array.from({ length: 170 }, (_, i) => {
  const x = Math.round((i * 97.3) % 1480);
  const left = x < 590;
  const inHill = left ? Math.abs(x - 260) < 250 : Math.abs(x - 900) < 230 || x > 1260;
  const ridge = left ? 92 + Math.round(Math.abs(x - 270) * 0.38) : x > 1260 ? 190 - Math.round((x - 1260) * 0.35) : 88 + Math.round(Math.abs(x - 900) * 0.42);
  return { x, y: ridge + 26 + ((i * 53) % 120), r: i % 5 === 0 ? 1.9 : 1.2, o: 0.35 + ((i * 7) % 6) / 10, inHill };
}).filter((light) => light.inHill);

const HOUSES = [
  { x: -10, w: 150, h: 118, c: "#1b2a50" },
  { x: 140, w: 120, h: 160, c: "#22325c" },
  { x: 260, w: 170, h: 104, c: "#1d2d55" },
  { x: 430, w: 130, h: 146, c: "#1a2950" },
  { x: 560, w: 150, h: 96, c: "#22325c" },
  { x: 710, w: 140, h: 138, c: "#1b2a50" },
  { x: 850, w: 170, h: 108, c: "#1f2f58" },
  { x: 1020, w: 120, h: 166, c: "#1a2950" },
  { x: 1140, w: 160, h: 112, c: "#22325c" },
  { x: 1300, w: 190, h: 148, c: "#1c2b53" }
];

export function StreetScene() {
  const [step, setStep] = useState(0);
  const lit = step === STEPS.length - 1;

  useEffect(() => {
    if (step === 0 || lit) return;
    const timer = setTimeout(() => setStep((s) => s + 1), 1500);
    return () => clearTimeout(timer);
  }, [step, lit]);

  const actual = STEPS[step];

  return (
    <div className="relative">
      <svg
        viewBox="0 0 1480 470"
        preserveAspectRatio="xMidYMax slice"
        className="block h-[380px] w-full lg:h-[420px]"
        role="img"
        aria-label={lit ? "Calle de Lima de noche con todas las farolas encendidas" : "Calle de Lima de noche con una farola apagada en el centro"}
      >
        <defs>
          <linearGradient id="zo-cone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd27a" stopOpacity=".72" />
            <stop offset="1" stopColor="#ffb84a" stopOpacity=".06" />
          </linearGradient>
          <radialGradient id="zo-halo">
            <stop offset="0" stopColor="#ffe2a3" stopOpacity=".95" />
            <stop offset=".25" stopColor="#ffc862" stopOpacity=".4" />
            <stop offset="1" stopColor="#ffc862" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="zo-pool">
            <stop offset="0" stopColor="#ffcf75" stopOpacity=".62" />
            <stop offset="1" stopColor="#ffcf75" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path
          d="M0 178 C90 90 190 60 300 92 S470 210 590 214 S800 96 920 84 S1100 170 1190 196 S1390 120 1480 110 V370 H0Z"
          fill="#2c355f"
        />
        {HILL_LIGHTS.map((light, i) => (
          <circle key={i} cx={light.x} cy={light.y} r={light.r} fill="#ffd591" opacity={light.o} />
        ))}

        {HOUSES.map((h, i) => {
          const top = 366 - h.h;
          return (
            <g key={h.x}>
              <rect x={h.x} y={top} width={h.w + 1} height={h.h} fill={h.c} />
              {/* Fierros de la azotea y tanque de agua */}
              {[12, 34, h.w - 22].map((dx) => (
                <path key={dx} d={`M${h.x + dx} ${top}v-13m5 13v-10`} stroke={h.c} strokeWidth="2" />
              ))}
              {i % 3 === 1 ? <path d={`M${h.x + h.w / 2} ${top}v-20q12-9 24 0v20z`} fill="#141f3f" /> : null}
              {Array.from({ length: Math.floor(h.w / 46) }, (_, c) => {
                const on = (i * 3 + c * 2) % 5 === 0;
                return (
                  <rect key={c} x={h.x + 18 + c * 46} y={top + 22} width="20" height="24" rx="1" fill={on ? "#f7c877" : "#111b39"} opacity="0.85" />
                );
              })}
              <rect x={h.x + h.w / 2 - 12} y="322" width="24" height="44" fill="#101a36" />
            </g>
          );
        })}

        <rect y="366" width="1480" height="20" fill="#3b4468" />
        <rect y="386" width="1480" height="84" fill="#151d38" />

        {LAMPS.map((x) => {
          const broken = x === BROKEN;
          const on = !broken || lit;
          return (
            <g key={x}>
              <g className={broken ? "transition-opacity duration-700" : undefined} opacity={on ? 1 : 0}>
                <path d={`M${x + 34} 152 L${x - 78} 378 H${x + 158}Z`} fill="url(#zo-cone)" />
                <ellipse cx={x + 40} cy="382" rx="150" ry="24" fill="url(#zo-pool)" />
                <circle cx={x + 40} cy="148" r="64" fill="url(#zo-halo)" />
              </g>
              <path d={`M${x} 378V150q0-18 18-18h26`} fill="none" stroke="#0c1430" strokeWidth="6" strokeLinecap="round" />
              <path d={`M${x + 22} 136h38l-6 12h-26z`} fill="#0c1430" />
              <ellipse
                cx={x + 41}
                cy="149"
                rx="13"
                ry="4.5"
                fill={on ? "#fff1cc" : "#5a648c"}
                className={broken && step === 3 ? "zo-flicker" : undefined}
              />
              <rect x={x - 6} y="362" width="12" height="18" rx="2" fill="#0c1430" />
            </g>
          );
        })}
      </svg>

      <div className="absolute inset-x-4 bottom-4 mx-auto flex max-w-[430px] items-center justify-between gap-4 rounded-xl bg-white py-3 pl-5 pr-3 text-primary shadow-[0_16px_40px_rgba(5,10,30,0.45)]">
        <div aria-live="polite" className="min-w-0">
          <p className="font-titulo-principal text-[16px] font-bold leading-tight">{actual.titulo}</p>
          <p className="mt-0.5 text-[14px] leading-snug text-on-surface-variant">{actual.detalle}</p>
        </div>
        {actual.boton ? (
          <button
            type="button"
            onClick={() => setStep(lit ? 0 : 1)}
            className="shrink-0 rounded-lg bg-primary px-4 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1d3767] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-blue"
          >
            {actual.boton}
          </button>
        ) : (
          <span aria-hidden className="mr-2 h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-slate-200 border-t-primary motion-reduce:animate-none" />
        )}
      </div>
    </div>
  );
}
