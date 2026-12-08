// app/dashboard/products/new/page.tsx
import { ProductForm } from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Agregar accesorio</h1>
      <ProductForm />
    </main>
  );
}