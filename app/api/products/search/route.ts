import { searchProducts, getAllProducts } from "@/services/DataSource";

// GET /api/products/search?q=pelota
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("q") ?? "";

  try {
    if (!search.trim()) {
      const all = await getAllProducts();
      return Response.json({ results: all, total: all.length });
    }

    const results = await searchProducts(search.trim());
    return Response.json({ results, total: results.length });
  } catch (error) {
    return Response.json(
      { error: true, message: (error as Error).message },
      { status: 500 },
    );
  }
}
