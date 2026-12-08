// app/dashboard/products/[id]/edit/page.tsx
import { ProductForm } from "@/components/ProductForm";
import { getProductByID } from "@/services/DataSource";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export default async function EditProductPage({ params }: RouteParams) {
  const { id } = await params;
  const numericId = Number(id);

  if (!id || Number.isNaN(numericId)) {
    notFound();
  }

  const product = await getProductByID(numericId);

  if (!product) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Editar accesorio</h1>
      <ProductForm product={product} />
    </main>
  );
}