import { PageHeader } from "@/components/layout/PageHeader";
import { MunicipalStatsCards } from "@/components/municipal/MunicipalStatsCards";
import { ReportExplorer } from "@/components/reports/ReportExplorer";
import { obtenerReportes } from "@/features/reportes/reporte.service";
import { obtenerMetricasDemo, reportesDemo } from "@/lib/demoData";

export const dynamic = "force-dynamic";

export default async function HistorialPage() {
  let todos = reportesDemo;
  let reportes = reportesDemo.filter((r) => r.estado === "ATENDIDO");

  try {
    todos = await obtenerReportes();
    reportes = await obtenerReportes({ estado: "ATENDIDO" });
  } catch {}

  const metricas = obtenerMetricasDemo(todos);

  return (
    <div className="flex flex-col gap-xl">
      <PageHeader titulo="Historial de reportes atendidos" descripcion="Calles reparadas, con sus fechas de solución e intervenciones." />
      <MunicipalStatsCards data={{ ...metricas, atendidos: reportes.length }} />
      <ReportExplorer reportes={reportes} />
    </div>
  );
}
