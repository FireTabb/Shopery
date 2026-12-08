import axios from "axios";

export async function getProductWishlistStatus(productId: string) {
  const { data } = await axios.get<{ isInWishlist: boolean }>(`/api/wishlist/${productId}`);

  return data.isInWishlist;
}
