import ServiceCard from "@/components/ServiceCard";
import { getProducts } from "@/services/products-service";
import SearchBar from "@/components/SearchBar";

export const dynamic = "force-dynamic";

export default async function ProductosPage() {
  const productsData = await getProducts();
  return (
    <main className="flex min-h-screen flex-col items-center gap-8 p-8">
      <h1 className="text-4xl font-bold">Accesorios</h1>

      <p className="text-lg text-default-500">
        Todo para consentir a tu mascota.
      </p>

      <SearchBar />

      <div className="flex flex-wrap justify-center gap-6">
        {productsData.map((item) => (
          <ServiceCard
            key={item.id}
            title={`${item.name} · $${item.price} ${item.currency}`}
            description={item.description}
            image={item.cover ?? "/images/accesorios.webp"}
            href={`/products/${item.id}`}
          />
        ))}
      </div>
    </main>
  );
}
