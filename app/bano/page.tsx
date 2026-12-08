import { CitaForm } from "@/components/CitaForm";
import FormShell from "@/components/FormShell";

export default function BanoPage() {
  return (
    <FormShell
      title="Agendar"
      accent="baño"
      subtitle="Llena los datos y reservamos tu lugar."
    >
      <CitaForm cita={{ type: "bano" }} />
    </FormShell>
  );
}