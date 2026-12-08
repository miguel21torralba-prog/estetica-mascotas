import { getAllCitas } from "@/services/CitasDataSource";
import { Table } from "@heroui/react";
import Link from "next/link";

export const dynamic = "force-dynamic";

/**
 * Vista con todas las citas en forma de tabla
 */
export default async function CitasDashboardPage() {
  const citasData = await getAllCitas();

  return (
    <main>
      <div className="mb-4 flex items-center justify-between">
        <h2>Citas</h2>

        <div className="flex gap-2">
          <Link
            href="/corte"
            className="inline-block mb-4 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          >
            Agendar corte
          </Link>
          <Link
            href="/bano"
            className="inline-block mb-4 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          >
            Agendar baño
          </Link>
        </div>
      </div>

      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Citas agendadas" className="min-w-[600px]">
            <Table.Header>
              <Table.Column isRowHeader>Servicio</Table.Column>
              <Table.Column>Dueño</Table.Column>
              <Table.Column>Teléfono</Table.Column>
              <Table.Column>Mascota</Table.Column>
              <Table.Column>Tipo</Table.Column>
              <Table.Column>Fecha</Table.Column>
              <Table.Column>Hora</Table.Column>
              <Table.Column>Notas</Table.Column>
              <Table.Column>Editar</Table.Column>
            </Table.Header>

            <Table.Body>
              {citasData.map((cita) => (
                <Table.Row key={cita.id}>
                  <Table.Cell>{cita.type === "corte" ? "Corte" : "Baño"}</Table.Cell>
                  <Table.Cell>{cita.owner_name}</Table.Cell>
                  <Table.Cell>{cita.phone}</Table.Cell>
                  <Table.Cell>{cita.pet_name}</Table.Cell>
                  <Table.Cell>{cita.pet_type}</Table.Cell>
                  <Table.Cell>{cita.date}</Table.Cell>
                  <Table.Cell>{cita.time}</Table.Cell>
                  <Table.Cell>{cita.notes ?? "-"}</Table.Cell>
                  <Table.Cell>
                    <Link
                      href={`/dashboard/citas/${cita.id}/edit`}
                      prefetch={false}
                      className="text-blue-500 hover:underline"
                    >
                      Editar
                    </Link>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </main>
  );
}
