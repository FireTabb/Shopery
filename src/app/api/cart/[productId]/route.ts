import { NextResponse } from "next/server";
import { z } from "zod";

import { getCartItem } from "@/src/features/cart/services/cart-services";
import { AppError } from "@/src/lib/errors/app-error";
import { ERROR_CODES } from "@/src/lib/errors/error-codes";

const productIdSchema = z.uuid();

type RouteContext = {
  params: Promise<{ productId: string }>;
};

export async function GET(_: Request, { params }: RouteContext) {
  const { productId } = await params;

  const validation = productIdSchema.safeParse(productId);

  if (!validation.success) {
    return NextResponse.json(
      { error: { code: ERROR_CODES.VALIDATION_INVALID_INPUT } },
      { status: 400 },
    );
  }

  try {
    const cartItem = await getCartItem(productId);

    return NextResponse.json({ cartItem });
  } catch (error) {
    if (error instanceof AppError) {
      return NextResponse.json({ error: { code: error.code } }, { status: 500 });
    }

    console.error("[GET_CART_ITEM]", error);

    return NextResponse.json(
      { error: { code: ERROR_CODES.INTERNAL_SERVER_ERROR } },
      { status: 500 },
    );
  }
}
