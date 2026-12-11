import axios from "axios";

export type CartItem = { id: string; quantity: number };

export async function getCartItem(
  productId: string,
  signal?: AbortSignal,
): Promise<CartItem | null> {
  const { data } = await axios.get<{ cartItem: CartItem | null }>(
    `/api/cart/${encodeURIComponent(productId)}`,
    { signal },
  );
  return data.cartItem;
}
