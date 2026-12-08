import type { Accesorio } from "@/data/info";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";

const TABLE = "Accesorios";

// Obtener todos los accesorios
export async function getAllProducts(): Promise<Accesorio[]> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.from(TABLE).select("*");

  if (error) {
    throw new Error(`Error al obtener productos: ${error.message}`);
  }
  return data as Accesorio[];
}

// Obtener accesorio por id
export async function getProductByID(id: number): Promise<Accesorio | null> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return null;
  }
  return data as Accesorio;
}

// Crear un accesorio
export async function createProduct(
  productData: Omit<Accesorio, "id">,
): Promise<Accesorio> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from(TABLE)
    .insert(productData)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Error al crear producto: ${error.message}`);
  }
  return data as Accesorio;
}

// Actualizar un accesorio
export async function updateProduct(
  id: number,
  productData: Partial<Omit<Accesorio, "id">>,
): Promise<Accesorio> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from(TABLE)
    .update(productData)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Error al actualizar producto: ${error.message}`);
  }
  return data as Accesorio;
}

// Eliminar un accesorio
export async function deleteProduct(id: number): Promise<void> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { error } = await supabase.from(TABLE).delete().eq("id", id);

  if (error) {
    throw new Error(`Error al eliminar producto: ${error.message}`);
  }
}

// Buscar un accesorio por query
export async function searchProducts(query: string): Promise<Accesorio[]> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .or(`name.ilike.%${query}%,brand.ilike.%${query}%`);

  if (error) {
    throw new Error(`Error al buscar productos: ${error.message}`);
  }
  return data as Accesorio[];
}
