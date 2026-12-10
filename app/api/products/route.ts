import { getAllProducts, createProduct } from "@/services/DataSource";

// GET /api/products
export async function GET() {
  try {
    const products = await getAllProducts();
    return Response.json(products);
  } catch (error) {
    return Response.json(
      { error: true, message: (error as Error).message },
      { status: 500 },
    );
  }
}

// POST /api/products
export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name || body.price === undefined) {
    return Response.json(
      { error: true, message: "name y price son obligatorios" },
      { status: 400 },
    );
  }

  try {
    const product = await createProduct(body);
    return Response.json(
      { status: "success", message: "Producto agregado", product },
      { status: 201 },
    );
  } catch (error) {
    return Response.json(
      { error: true, message: (error as Error).message },
      { status: 500 },
    );
  }
}
