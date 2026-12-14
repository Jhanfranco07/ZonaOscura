import { PageHeader } from "@/components/layout/PageHeader";
import { ReportExplorer } from "@/components/reports/ReportExplorer";
import { obtenerPrioridadesMunicipales } from "@/features/municipal/prioridad.service";
import { reportesDemo } from "@/lib/demoData";

export const dynamic = "force-dynamic";

export default async function PrioridadesPage() {
  let reportes: any[] = reportesDemo.map((reporte) => ({ ...reporte, _count: { confirmaciones: reporte.prioridad === "ALTA" ? 8 : 3 } }));
  try {
    reportes = await obtenerPrioridadesMunicipales();
  } catch {}

  return (
    <div className="flex flex-col gap-xl">
      <PageHeader titulo="Prioridades de atención" descripcion="Reportes ordenados por riesgo y confirmaciones de los vecinos." />
      <ReportExplorer reportes={reportes} mode="priority" />
    </div>
  );
}
