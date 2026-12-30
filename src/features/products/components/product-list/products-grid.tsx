import type { Product } from "../../types/product";
import ProductCard from "../product-card/product-card";

type ProductsGridProps = {
  products: Product[];
  wishlistProductIds: string[];
  cartProductIds: string[];
};

function ProductsGrid({ products, wishlistProductIds, cartProductIds }: ProductsGridProps) {
  return (
    <div className="w-full mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isInWishlist={wishlistProductIds.includes(product.id)}
          isInCart={cartProductIds.includes(product.id)}
        />
      ))}
    </div>
  );
}

export default ProductsGrid;
