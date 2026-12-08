import { getAllCitas, createCita } from "@/services/CitasDataSource";

const TIPOS = ["corte", "bano"];

// GET /api/citas
export async function GET() {
  try {
    const citas = await getAllCitas();
    return Response.json(citas);
  } catch (error) {
    return Response.json(
      { error: true, message: (error as Error).message },
      { status: 500 },
    );
  }
}

// POST /api/citas
export async function POST(request: Request) {
  const body = await request.json();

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

  const today = new Date().toISOString().slice(0, 10);
  if (body.date < today) {
    return Response.json(
      { error: true, message: "La fecha no puede estar en el pasado" },
      { status: 400 },
    );
  }

  try {
    const cita = await createCita({
      type: body.type,
      owner_name: body.owner_name.trim(),
      phone: body.phone.trim(),
      pet_name: body.pet_name.trim(),
      pet_type: body.pet_type.trim(),
      date: body.date,
      time: body.time,
      notes: body.notes?.trim() || null,
    });

    return Response.json(
      { status: "success", message: "Cita agendada", cita },
      { status: 201 },
    );
  } catch (error) {
    return Response.json(
      { error: true, message: (error as Error).message },
      { status: 500 },
    );
  }
}