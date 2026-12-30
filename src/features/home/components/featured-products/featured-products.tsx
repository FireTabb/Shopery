import ProductCard from "../../../products/components/product-card/product-card";
import type { Product } from "../../../products/types/product";
import { mapProduct } from "../../../products/mapper/product.mapper";
import { getFeaturedProducts } from "../../../products/services/product-service";
import { SectionHeader } from "./../section-header";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { getWishlistProductIds } from "@/src/features/wishlist/services/wishlist-service";
import { getCartProductIds } from "@/src/features/cart/services/cart-services";

async function FeaturedProducts() {
  let databaseProducts;
  let wishlistProductIds: string[] = [];
  let cartProductIds: string[] = [];

  try {
    databaseProducts = await getFeaturedProducts();
    if (databaseProducts.length > 0) {
      [wishlistProductIds, cartProductIds] = await Promise.all([
        getWishlistProductIds(),
        getCartProductIds(),
      ]);
    }
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-16 md:mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  if (databaseProducts.length === 0) {
    return null;
  }

  const products: Product[] = databaseProducts
    .slice(0, 4)
    .map((databaseProduct) => mapProduct(databaseProduct));

  return (
    <section className="wrapper mt-16 md:mt-35 flex items-center flex-col">
      <SectionHeader header={"Featured Products"} href="/products?featured=true" />
      <div className="grid w-full grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isInWishlist={wishlistProductIds.includes(product.id)}
            isInCart={cartProductIds.includes(product.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
