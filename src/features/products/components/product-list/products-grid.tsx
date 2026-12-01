import type { Product } from "../../types/product";
import ProductCard from "../product-card/product-card";

type ProductsGridProps = {
  products: Product[];
};

async function ProductsGrid({ products }: ProductsGridProps) {
  return (
    <div className="w-full mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductsGrid;
