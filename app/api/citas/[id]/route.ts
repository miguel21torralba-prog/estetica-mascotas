import { getCitaByID, updateCita } from "@/services/CitasDataSource";

type RouteParams = {
  params: Promise<{ id: string }>;
};

const TIPOS = ["corte", "bano"];
const MASCOTAS = ["Perro", "Gato"];

// GET /api/citas/:id
export async function GET(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  const numericId = Number(id);

  if (!id || Number.isNaN(numericId)) {
    return Response.json(
      { error: true, message: "URL incorrecta" },
      { status: 400 },
    );
  }

  const cita = await getCitaByID(numericId);

  if (!cita) {
    return Response.json(
      { error: true, message: "cita no existe" },
      { status: 404 },
    );
  }

  return Response.json(cita);
}

// PUT /api/citas/:id
export async function PUT(request: Request, { params }: RouteParams) {
  const { id } = await params;
  const numericId = Number(id);

  if (!id || Number.isNaN(numericId)) {
    return Response.json(
      { error: true, message: "URL incorrecta" },
      { status: 400 },
    );
  }

  const body = await request.json();
  const cita = await getCitaByID(numericId);

  if (!cita) {
    return Response.json(
      { error: true, message: "cita no existe" },
      { status: 404 },
    );
  }

  const required = ["type", "owner_name", "phone", "pet_name", "pet_type", "date", "time"];
  const missing = required.filter((field) => !String(body[field] ?? "").trim());

  if (missing.length > 0) {
    return Response.json(
      { error: true, message: `Faltan campos: ${missing.join(", ")}` },
      { status: 400 },
    );
  }

  if (!TIPOS.includes(body.type)) {
    return Response.json(
      { error: true, message: "type debe ser corte o bano" },
      { status: 400 },
    );
  }

  if (!MASCOTAS.includes(body.pet_type)) {
    return Response.json(
      { error: true, message: "pet_type debe ser Perro o Gato" },
      { status: 400 },
    );
  }

  try {
    const updated = await updateCita(numericId, {
      type: body.type,
      owner_name: body.owner_name.trim(),
      phone: body.phone.trim(),
      pet_name: body.pet_name.trim(),
      pet_type: body.pet_type,
      date: body.date,
      time: body.time,
      notes: body.notes?.trim() || null,
    });

    return Response.json({
      status: "success",
      message: "cita actualizada",
      cita: updated,
    });
  } catch (error) {
    return Response.json(
      { error: true, message: (error as Error).message },
      { status: 500 },
    );
  }
}