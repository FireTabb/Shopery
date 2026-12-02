import ProductCard from "../../../products/components/product-card/product-card";
import type { Product } from "../../../products/types/product";
import { mapProduct } from "../../../products/mapper/product.mapper";
import { getFeaturedProducts } from "../../../products/services/product-service";
import { SectionHeader } from "./../section-header";

async function FeaturedProducts() {
  const databaseProducts = await getFeaturedProducts();
  const products: Product[] = databaseProducts
    .map((databaseProduct) => mapProduct(databaseProduct))
    .slice(0, 4);

  return (
    <section className="wrapper mt-35 flex items-center flex-col">
      <SectionHeader header={"Featued Products"} href="/" />
      <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
