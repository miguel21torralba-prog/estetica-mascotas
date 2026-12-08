import type { Accesorio } from "@/data/info";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api";

const getApiUrl = (path: string) => `${API_BASE_URL}${path}`;

export async function getProducts(): Promise<Accesorio[]> {
  const response = await fetch(getApiUrl("/products"), {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("No se pudieron obtener los productos");
  }

  return response.json();
}

export async function getProductByID(id: number): Promise<Accesorio> {
  const response = await fetch(getApiUrl(`/products/${id}`), {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("No se pudo obtener el producto");
  }

  return response.json();
}

export async function searchProduct(query: string): Promise<Accesorio[]> {
  const response = await fetch(
    getApiUrl(`/products/search?q=${encodeURIComponent(query)}`),
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error("No se pudo realizar la búsqueda");
  }

  const data = await response.json();
  return data.results;
}