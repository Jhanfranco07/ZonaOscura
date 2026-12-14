import { PageHeader } from "@/components/layout/PageHeader";
import { ReportExplorer } from "@/components/reports/ReportExplorer";
import { obtenerReportes } from "@/features/reportes/reporte.service";
import { reportesDemo } from "@/lib/demoData";

export const dynamic = "force-dynamic";

export default async function ReportesPage({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const q = typeof searchParams.q === "string" ? searchParams.q : "";
  let reportes = reportesDemo;
  try {
    reportes = await obtenerReportes();
  } catch {}

  return (
    <div className="flex flex-col gap-lg">
      <PageHeader titulo="Reportes registrados" descripcion="Busca una calle y revisa en qué estado está su atención." />
      <ReportExplorer key={q} reportes={reportes} initialQuery={q} />
    </div>
  );
}
