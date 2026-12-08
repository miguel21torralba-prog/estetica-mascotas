import { CitaForm } from "@/components/CitaForm";
import FormShell from "@/components/FormShell";

export default function CortePage() {
  return (
    <FormShell
      title="Agendar"
      accent="corte de pelo"
      subtitle="Llena los datos y reservamos tu lugar."
    >
      <CitaForm cita={{ type: "corte" }} />
    </FormShell>
  );
}