import { NextResponse } from "next/server";
import { isProductInWishlist } from "@/src/features/wishlist/services/wishlist-service";

type RouteContext = {
  params: Promise<{ productId: string }>;
};

export async function GET(_: Request, { params }: RouteContext) {
  const { productId } = await params;

  const isInWishlist = await isProductInWishlist(productId);
  return NextResponse.json({ isInWishlist });
}

