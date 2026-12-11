import type { DatabaseCartItem } from "../services/cart-services";
import type { CartImage } from "../types/cart";

type DatabaseCartstImage = DatabaseCartItem["product"]["images"][number];
type DatabaseCartImages = DatabaseCartItem["product"]["images"];

export function mapImage(image: DatabaseCartstImage): CartImage {
  return {
    id: image.id,
    altText: image.alt_text ?? "",
    imageUrl: image.image_url,
    isPrimary: image.is_primary,
  };
}

export function mapImages(images: DatabaseCartImages): CartImage[] {
  return images.map(mapImage).filter((image) => image.isPrimary === true);
}
