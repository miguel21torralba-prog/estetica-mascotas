// app/dashboard/products/page.tsx
import { getAllProducts } from "@/services/DataSource";
import { Table } from "@heroui/react";
import Link from "next/link";

export const dynamic = "force-dynamic";

/**
 * Vista de administración con todos los accesorios en forma de tabla
 */
export default async function DashboardProductsPage() {
  const productsData = await getAllProducts();

  return (
    <main>
      <div className="mb-4 flex items-center justify-between">
        <h2>Accesorios</h2>

        <Link
          href="/dashboard/products/new"
          className="inline-block mb-4 rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          Agregar accesorio
        </Link>
      </div>

      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Accesorios" className="min-w-[600px]">
            <Table.Header>
              <Table.Column isRowHeader>Nombre</Table.Column>
              <Table.Column>Descripción</Table.Column>
              <Table.Column>Marca</Table.Column>
              <Table.Column>Precio</Table.Column>
              <Table.Column>Stock</Table.Column>
              <Table.Column>Rating</Table.Column>
              <Table.Column>Editar</Table.Column>
            </Table.Header>

            <Table.Body>
              {productsData.map((product) => (
                <Table.Row key={product.id}>
                  <Table.Cell>{product.name}</Table.Cell>
                  <Table.Cell>{product.description}</Table.Cell>
                  <Table.Cell>{product.brand}</Table.Cell>
                  <Table.Cell>
                    {product.price} {product.currency}
                  </Table.Cell>
                  <Table.Cell>{product.stock}</Table.Cell>
                  <Table.Cell>{product.rating}</Table.Cell>
                  <Table.Cell>
                    <Link
                      href={`/dashboard/products/${product.id}/edit`}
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