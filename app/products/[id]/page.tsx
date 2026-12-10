import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductByID } from "@/services/products-service";

export const dynamic = "force-dynamic";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export default async function ProductoDetallePage({ params }: RouteParams) {
  const { id } = await params;
  const numericId = Number(id);

  if (!id || Number.isNaN(numericId)) {
    notFound();
  }

  let producto;
  try {
    producto = await getProductByID(numericId);
  } catch {
    notFound();
  }

  const cover = producto.cover ?? "/images/accesorios.webp";
  const images = producto.images ?? [];

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 p-8">
      <Link href="/products" className="text-accent hover:underline">
        ← Volver a accesorios
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <img
            src={cover}
            alt={producto.name}
            className="w-full rounded-2xl object-cover"
          />
          <div className="flex gap-2">
            {images.map((img) => (
              <img
                key={img}
                src={img}
                alt={producto.name}
                className="h-20 w-20 rounded-lg object-cover"
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-sm text-default-500">{producto.brand}</p>
          <h1 className="text-3xl font-bold">{producto.name}</h1>
          <p>{producto.description}</p>
          <p className="text-2xl font-semibold">
            ${producto.price} {producto.currency}
          </p>
          <p className="text-default-500">
            ⭐ {producto.rating} · {producto.stock} disponibles
          </p>

          <button className="w-fit cursor-pointer rounded-xl bg-accent px-6 py-3 font-medium text-white transition hover:opacity-90 active:scale-95">
            Agregar al carrito
          </button>
        </div>
      </div>
    </main>
  );
}