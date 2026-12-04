import ProductCard from "../../../products/components/product-card/product-card";
import type { Product } from "../../../products/types/product";
import { mapProduct } from "../../../products/mapper/product.mapper";
import { getProducts } from "../../../products/services/product-service";
import { SectionHeader } from "../section-header";

console.log("best selling product is not functional, it can work when order section work");
async function TopSellingProducts() {
  const { products: databaseProducts } = await getProducts();
  const products: Product[] = databaseProducts
    .map((databaseProduct) => mapProduct(databaseProduct))
    .slice(0, 5);

  return (
    <section className="wrapper mt-35">
      <SectionHeader header={"Best Seller Products"} href="/" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default TopSellingProducts;
