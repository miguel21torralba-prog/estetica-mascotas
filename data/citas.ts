export type Cita = {
  id: number;
  created_at?: string;
  type: "corte" | "bano";
  owner_name: string;
  phone: string;
  pet_name: string;
  pet_type: string;
  date: string;
  time: string;
  notes: string | null;
}
