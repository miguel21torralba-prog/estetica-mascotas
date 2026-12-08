import { CitaForm } from "@/components/CitaForm";
import FormShell from "@/components/FormShell";
import { getCitaByID } from "@/services/CitasDataSource";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export default async function EditCitaPage({ params }: RouteParams) {
  const { id } = await params;
  const numericId = Number(id);

  if (!id || Number.isNaN(numericId)) {
    notFound();
  }

  const cita = await getCitaByID(numericId);

  if (!cita) {
    notFound();
  }

    return (
    <FormShell title="Editar" accent="cita">
      <CitaForm cita={cita} />
    </FormShell>
  );
}