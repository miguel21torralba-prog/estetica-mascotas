import { CitaForm } from "@/components/CitaForm";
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
    <main className="flex min-h-screen flex-col items-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Editar cita</h1>
      <CitaForm cita={cita} />
    </main>
  );
}