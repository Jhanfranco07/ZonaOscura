import { PageHeader } from "@/components/layout/PageHeader";
import { ReportExplorer } from "@/components/reports/ReportExplorer";
import { obtenerReportes } from "@/features/reportes/reporte.service";
import { reportesDemo } from "@/lib/demoData";

export const dynamic = "force-dynamic";

export default async function MapaPage() {
  let reportes = reportesDemo;
  try {
    reportes = await obtenerReportes();
  } catch {}

  return (
    <div className="flex flex-col gap-lg">
      <PageHeader titulo="Mapa de zonas oscuras" descripcion="Filtra por distrito, estado o tipo de problema y toca un punto para ver su detalle." />
      <ReportExplorer reportes={reportes} mode="map" />
    </div>
  );
}
