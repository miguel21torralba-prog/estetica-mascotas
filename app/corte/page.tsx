import { CitaForm } from "@/components/CitaForm";

export default function CortePage() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Agendar corte de pelo</h1>
      <CitaForm cita={{ type: "corte" }} />
    </main>
  );
}