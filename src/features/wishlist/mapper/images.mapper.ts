import type { DatabaseWishlistItem } from "../services/wishlist-service";
import type { WishlistImage } from "../types/wishlist";

type DatabaseWishlistImage = DatabaseWishlistItem["product"]["images"][number];
type DatabaseWishlistImages = DatabaseWishlistItem["product"]["images"];

export function mapImage(image: DatabaseWishlistImage): WishlistImage {
  return {
    id: image.id,
    altText: image.alt_text ?? "",
    imageUrl: image.image_url,
    isPrimary: image.is_primary,
  };
}

export function mapImages(images: DatabaseWishlistImages): WishlistImage[] {
  return images.map(mapImage).filter((image) => image.isPrimary === true);
}
