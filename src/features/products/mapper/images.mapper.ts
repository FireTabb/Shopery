import type { DatabaseProduct } from "../services/product-service";
import type { ProductImage } from "../types/product";

type DatabaseImage = DatabaseProduct["images"][number];
type DatabaseImages = DatabaseProduct["images"];

export function mapImage(image: DatabaseImage): ProductImage {
  return {
    id: image.id,
    altText: image.alt_text ?? "",
    displayOrder: image.display_order ?? 0,
    imageUrl: image.image_url,
    isPrimary: image.is_primary,
  };
}

export function mapImages(images: DatabaseImages): ProductImage[] {
  return images.map(mapImage);
}
