import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { searchProduct } from "@/services/products-service";

export const dynamic = "force-dynamic";

type RouteParams = {
  params: Promise<{ q: string }>;
};

export default async function SearchProductsPage({ params }: RouteParams) {
  const { q } = await params;
  const query = decodeURIComponent(q);
  const products = await searchProduct(query);

  return (
    <main className="flex min-h-screen flex-col items-center gap-8 p-8">
      <Link href="/products" className="text-accent hover:underline">
        ← Volver a accesorios
      </Link>

      <h1 className="text-3xl font-bold">Resultados para "{query}"</h1>

      {!products?.length ? (
        <p className="text-default-500">
          No se encontraron productos para su consulta.
        </p>
      ) : (
        <div className="flex flex-wrap justify-center gap-6">
          {products.map((item) => (
            <ServiceCard
              key={item.id}
              title={`${item.name} · $${item.price} ${item.currency}`}
              description={item.description}
              image={item.cover ?? "/images/accesorios.webp"}
              href={`/products/${item.id}`}
            />
          ))}
        </div>
      )}
    </main>
  );
}
