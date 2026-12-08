import {
  getProductByID,
  updateProduct,
  deleteProduct,
} from "@/services/DataSource";

type RouteParams = {
  params: Promise<{ id: string }>;
};

// GET /api/products/:id
export async function GET(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  const numericId = Number(id);

  if (!id || Number.isNaN(numericId)) {
    return Response.json(
      { error: true, message: "URL incorrecta" },
      { status: 400 },
    );
  }

  const product = await getProductByID(numericId);

  if (!product) {
    return Response.json(
      { error: true, message: "producto no existe" },
      { status: 404 },
    );
  }

  return Response.json(product);
}

// PUT /api/products/:id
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
  const product = await getProductByID(numericId);

  if (!product) {
    return Response.json(
      { error: true, message: "producto no existe" },
      { status: 404 },
    );
  }

  try {
    const updatedProduct = await updateProduct(numericId, body);
    return Response.json({
      status: "success",
      message: "producto actualizado",
      product: updatedProduct,
    });
  } catch (error) {
    return Response.json(
      { error: true, message: (error as Error).message },
      { status: 500 },
    );
  }
}

// DELETE /api/products/:id
export async function DELETE(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  const numericId = Number(id);

  if (!id || Number.isNaN(numericId)) {
    return Response.json(
      { error: true, message: "URL incorrecta" },
      { status: 400 },
    );
  }

  const product = await getProductByID(numericId);

  if (!product) {
    return Response.json(
      { error: true, message: "producto no existe" },
      { status: 404 },
    );
  }

  try {
    await deleteProduct(numericId);
    return Response.json({
      status: "success",
      message: "producto eliminado",
      product,
    });
  } catch (error) {
    return Response.json(
      { error: true, message: (error as Error).message },
      { status: 500 },
    );
  }
}
