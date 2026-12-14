import Link from "next/link";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentReports } from "@/components/dashboard/RecentReports";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { obtenerMetricasReportes, obtenerReportes } from "@/features/reportes/reporte.service";
import { obtenerMetricasDemo, reportesDemo } from "@/lib/demoData";

export const dynamic = "force-dynamic";

export default async function PanelPage() {
  let reportes = reportesDemo;
  let metricas = obtenerMetricasDemo(reportesDemo);

  try {
    reportes = await obtenerReportes();
    metricas = await obtenerMetricasReportes();
  } catch {
    // El prototipo conserva datos coherentes si la base de datos no responde.
  }

  return (
    <div className="flex flex-col gap-lg lg:gap-xl">
      <PageHeader titulo="Resumen" descripcion="Cómo están hoy los reportes de iluminación en Lima.">
        <Link href="/reportes/nuevo" className="rounded-lg bg-amber-400 px-md py-sm font-semibold text-primary transition-colors hover:bg-amber-300">
          Reportar una calle
        </Link>
      </PageHeader>

      <section className="grid grid-cols-1 gap-gutter max-lg:grid-cols-2 max-lg:gap-sm md:grid-cols-2 lg:grid-cols-4">
        <StatsCard titulo="Reportes recibidos" descripcion="En total" valor={metricas.total} tono="azul" icono={<span className="material-symbols-outlined">inbox</span>} />
        <StatsCard titulo="Zonas pendientes" descripcion="Esperan revisión" valor={metricas.pendientes} tono="ambar" icono={<span className="material-symbols-outlined">pending_actions</span>} />
        <StatsCard titulo="Zonas atendidas" descripcion="Ya tienen luz" valor={metricas.atendidos} tono="verde" icono={<span className="material-symbols-outlined">check_circle</span>} />
        <StatsCard titulo="Zonas críticas" descripcion="Riesgo o prioridad alta" valor={metricas.criticos} destacado icono={<span className="material-symbols-outlined">warning</span>} />
      </section>

      <div className="grid grid-cols-1 gap-gutter max-lg:gap-lg lg:grid-cols-12">
        <div className="lg:col-span-8">
          <RecentReports reportes={reportes.slice(0, 5)} />
        </div>
        <div className="lg:col-span-4">
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
