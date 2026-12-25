import ProductCard from "../../../products/components/product-card/product-card";
import { mapProduct } from "../../../products/mapper/product.mapper";
import { getTopSellingProducts } from "../../../products/services/product-service";
import { SectionHeader } from "../section-header";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

console.log("best selling product is not functional, it can work when order section work");
async function TopSellingProducts() {
  let products;
  try {
    const databaseProducts = await getTopSellingProducts();
    products = databaseProducts.map((databaseProduct) => mapProduct(databaseProduct)).slice(0, 5);
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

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
