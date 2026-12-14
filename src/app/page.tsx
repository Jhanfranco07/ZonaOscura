import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LandingMapLazy } from "@/components/landing/LandingMapLazy";
import { StreetScene } from "@/components/landing/StreetScene";
import { Logo } from "@/components/layout/Logo";
import { obtenerReportes } from "@/features/reportes/reporte.service";
import { reportesDemo } from "@/lib/demoData";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "ZonaOscura | Reporta calles sin luz en Lima",
  description: "Marca en el mapa las calles con poca iluminación y sigue su atención hasta que vuelva la luz."
};

const pasos = [
  { titulo: "Marcas la calle", texto: "Ubicas el punto en el mapa, eliges el problema y, si puedes, adjuntas una foto." },
  { titulo: "Tus vecinos confirman", texto: "Cada confirmación suma. Los puntos con más riesgo suben de prioridad." },
  { titulo: "La municipalidad actúa", texto: "El equipo revisa el caso, programa la intervención y actualiza el estado." },
  { titulo: "Queda registrado", texto: "La calle atendida pasa al historial, para saber qué se hizo y cuándo." }
];

const cta =
  "inline-flex items-center justify-center rounded-lg px-5 py-3.5 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const h2 = "text-balance font-titulo-principal text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.02em]";

export default async function LandingPage() {
  let reportes = reportesDemo;
  try {
    reportes = await obtenerReportes();
  } catch {
    // Sin base de datos se muestran los reportes de demostración.
  }

  const puntos = reportes
    .filter((reporte) => reporte.estado !== "RECHAZADO")
    .slice(0, 6)
    .map(({ id, direccion, distrito, latitud, longitud, tipoProblema, estado }) => ({
      id,
      direccion,
      distrito,
      latitud,
      longitud,
      tipoProblema,
      estado
    }));

  return (
    <div className="bg-[#f4f7fb] text-primary">
      <section className="overflow-hidden bg-[linear-gradient(180deg,#13234a_0%,#23366a_42%,#5b5378_68%,#a8735f_86%)] text-white">
        <header className="mx-auto flex max-w-[calc(72rem+2.5rem)] items-center justify-between gap-4 px-5 py-5">
          <Link href="/" aria-label="ZonaOscura, inicio">
            <Logo />
          </Link>
          <nav aria-label="Principal" className="flex items-center gap-7 text-[15px] font-semibold">
            <a href="#mapa" className="hidden underline-offset-4 hover:underline md:inline">
              Mapa
            </a>
            <a href="#como-funciona" className="hidden underline-offset-4 hover:underline md:inline">
              Cómo funciona
            </a>
            <a href="#municipalidades" className="hidden underline-offset-4 hover:underline md:inline">
              Municipalidades
            </a>
            <Link href="/panel" className="rounded-lg border border-white/40 px-4 py-2.5 transition-colors hover:bg-white/10">
              Abrir la app
            </Link>
          </nav>
        </header>

        <div className="relative z-10 mx-auto max-w-[calc(72rem+2.5rem)] px-5 pt-10">
          <h1 className="max-w-[15ch] text-balance font-titulo-principal text-[clamp(2.6rem,6.4vw,5rem)] font-extrabold leading-[1] tracking-[-0.025em]">
            Que ninguna calle se quede a oscuras
          </h1>
          <p className="mt-5 max-w-[52ch] text-[18px] leading-[1.6] text-blue-50">
            Reporta las calles de Lima con poca iluminación, mira qué puntos evitar de noche y sigue cada caso hasta que vuelva la luz.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/reportes/nuevo" className={`${cta} bg-amber-400 text-primary hover:bg-amber-300`}>
              Reportar una calle
            </Link>
            <Link href="/mapa" className={`${cta} bg-white/10 hover:bg-white/20`}>
              Ver el mapa
            </Link>
          </div>
        </div>
        <div className="lg:-mt-14">
          <StreetScene />
        </div>
      </section>

      <section id="mapa" className="scroll-mt-4 bg-[#151d38] px-5 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className={`${h2} max-w-[20ch]`}>Mira dónde falta luz antes de salir</h2>
          <p className="mb-10 mt-4 max-w-[60ch] text-[17px] leading-relaxed text-blue-100">
            Elige un punto para ver qué pasa ahí y cómo va su atención. Este prototipo muestra reportes de demostración.
          </p>
          <LandingMapLazy puntos={puntos} />
        </div>
      </section>

      <section id="como-funciona" className="scroll-mt-4 px-5 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className={h2}>Del reporte a la luz</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((paso, i) => (
              <li key={paso.titulo}>
                <div aria-hidden className="mb-5 flex gap-1.5">
                  {pasos.map((otro, j) => (
                    <span
                      key={otro.titulo}
                      className={`h-3 w-3 rounded-full ${j <= i ? "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,.75)]" : "bg-slate-300"}`}
                    />
                  ))}
                </div>
                <h3 className="font-titulo-principal text-[21px] font-bold leading-snug">{paso.titulo}</h3>
                <p className="mt-2 leading-relaxed text-on-surface-variant">{paso.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="municipalidades" className="scroll-mt-4 overflow-hidden bg-white px-5 py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[5fr_7fr]">
          <div>
            <h2 className={h2}>La municipalidad sabe por dónde empezar</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-on-surface-variant">
              El panel ordena los casos por riesgo y confirmaciones, resume cada distrito y genera un informe en PDF para programar el mantenimiento.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/municipal" className={`${cta} bg-primary text-white hover:bg-[#1d3767] focus-visible:outline-safety-blue`}>
                Ver panel municipal
              </Link>
              <Link href="/municipal/informes" className="font-semibold text-blue-700 underline-offset-4 hover:underline">
                Ver un informe
              </Link>
            </div>
          </div>
          <Image
            src="/panel-municipal.webp"
            width={1280}
            height={800}
            alt="Panel municipal con totales, resumen por distrito y reportes recientes"
            className="rounded-xl shadow-[0_24px_60px_rgba(16,33,63,0.2)] ring-1 ring-slate-200 lg:w-[120%] lg:max-w-none"
          />
        </div>
      </section>

      <footer className="bg-primary px-5 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center">
          <p className="max-w-[22ch] text-balance font-titulo-principal text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-[1.1]">
            ¿Hay una calle sin luz cerca de tu casa?
          </p>
          <Link href="/reportes/nuevo" className={`${cta} bg-amber-400 text-primary hover:bg-amber-300`}>
            Reportar una calle
          </Link>
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/15 py-7 text-[14px] text-blue-100">
          <span>Prototipo académico. No es un canal oficial de atención municipal.</span>
          <a href="https://jhandev07.vercel.app/" className="underline-offset-4 hover:underline">
            Desarrollado por Jhan Franco
          </a>
        </div>
      </footer>
    </div>
  );
}
