import { ProductForm } from "@/components/ProductForm";
import FormShell from "@/components/FormShell";

export default function NewProductPage() {
  return (
    <FormShell title="Agregar" accent="accesorio">
      <ProductForm />
    </FormShell>
  );
}
