import { getWishlistProductIds } from "@/src/features/wishlist/services/wishlist-service";
import ProductCard from "../../../products/components/product-card/product-card";
import { mapProduct } from "../../../products/mapper/product.mapper";
import { getTopSellingProducts } from "../../../products/services/product-service";
import { SectionHeader } from "../section-header";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { getCartProductIds } from "@/src/features/cart/services/cart-services";

async function TopSellingProducts() {
  let databaseProducts;
  let wishlistProductIds: string[] = [];
  let cartProductIds: string[] = [];

  try {
    databaseProducts = await getTopSellingProducts();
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

  const products = databaseProducts
    .map((databaseProduct) => mapProduct(databaseProduct))
    .slice(0, 5);

  return (
    <section className="wrapper mt-16 md:mt-35">
      <SectionHeader header={"Best Seller Products"} href="/products" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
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

export default TopSellingProducts;
