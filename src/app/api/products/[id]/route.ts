import { NextResponse } from "next/server";
import { getProductById } from "@/src/features/products/services/product-service";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    const product = await getProductById(id);

    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product }, { status: 200 });
  } catch (error) {
    console.error("GET /api/products/[id] error:", error);

    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
