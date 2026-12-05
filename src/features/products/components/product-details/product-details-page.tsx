import { getProductBySlug } from "../../services/product-service";
import { mapProduct } from "../../mapper/product.mapper";
import { Product } from "../../types/product";
import ProductDetails from "./top-secion/product-details";
import ProductButtomSection from "./buttom-section/product-buttom-section";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { notFound } from "next/navigation";
type ProductDetailsPage = {
  params: Promise<{ slug: string }>;
};
async function ProductDetailsPage({ params }: ProductDetailsPage) {
  const { slug } = await params;
  let databaseProduct;

  try {
    databaseProduct = await getProductBySlug(slug);
  } catch (error) {
    if (error instanceof AppError)
      return <p className="text-red-500 bsm">{getErrorMessage(error.code)}</p>;

    throw error;
  }

  if (!databaseProduct) notFound();
  const product: Product = mapProduct(databaseProduct);

  return (
    <div className="wrapper">
      {/* =========================================
          Top Section: Product Info
          ========================================= */}
      <ProductDetails product={product} />

      {/* =========================================
          Bottom Section: Tabs (Descriptions & Feedback)
          ========================================= */}
      <ProductButtomSection fullDescription={product.fullDescription} />
    </div>
  );
}

export default ProductDetailsPage;
