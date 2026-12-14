import { PageHeader } from "@/components/layout/PageHeader";
import { ReportForm } from "@/components/reports/ReportForm";

export default function NuevoReportePage() {
  return (
    <div className="flex flex-col gap-lg">
      <PageHeader titulo="Reportar una calle oscura" descripcion="Indica dónde está, qué ocurre y, si puedes, adjunta una foto." />
      <ReportForm />
    </div>
  );
}
