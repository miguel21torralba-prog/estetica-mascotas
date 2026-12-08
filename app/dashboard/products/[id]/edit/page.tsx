// app/dashboard/products/[id]/edit/page.tsx
import FormShell from "@/components/FormShell";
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
    <FormShell title="Editar" accent="accesorio">
      <ProductForm product={product} />
    </FormShell>
  );
}