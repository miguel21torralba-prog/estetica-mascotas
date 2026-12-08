import type { Cita } from "@/data/citas";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";

const TABLE = "Citas";

// Obtener todas las citas
export async function getAllCitas(): Promise<Cita[]> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("date", { ascending: true })
    .order("time", { ascending: true });

  if (error) {
    throw new Error(`Error al obtener citas: ${error.message}`);
  }
  return data as Cita[];
}

// Obtener una cita por id
export async function getCitaByID(id: number): Promise<Cita | null> {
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
  return data as Cita;
}

// Crear una cita
export async function createCita(
  citaData: Omit<Cita, "id" | "created_at">,
): Promise<Cita> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from(TABLE)
    .insert(citaData)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Error al crear cita: ${error.message}`);
  }
  return data as Cita;
}

// Actualizar una cita
export async function updateCita(
  id: number,
  citaData: Partial<Omit<Cita, "id" | "created_at">>,
): Promise<Cita> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from(TABLE)
    .update(citaData)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(`Error al actualizar cita: ${error.message}`);
  }
  return data as Cita;
}
