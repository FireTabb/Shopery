import { NextResponse } from "next/server";
import { getCartItem } from "@/src/features/cart/services/cart-services";

type RouteContext = {
  params: Promise<{ productId: string }>;
};

export async function GET(_: Request, { params }: RouteContext) {
  const { productId } = await params;

  const cartItem = await getCartItem(productId);
  return NextResponse.json({ cartItem });
}
