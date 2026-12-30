import { getProductBySlug } from "../../services/product-service";
import { mapProduct } from "../../mapper/product.mapper";
import { Product } from "../../types/product";
import ProductDetails from "./top-section/product-details";
import ProductBottomSection from "./bottom-section/product-bottom-section";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";
import { notFound } from "next/navigation";
import { getProductReviews } from "@/src/features/reviews/services/get-product-reviews";
import { getCurrentUser } from "@/src/features/auth/services/get-current-user";
type ProductDetailsPage = {
  params: Promise<{ slug: string }>;
};
async function ProductDetailsPage({ params }: ProductDetailsPage) {
  const { slug } = await params;
  let databaseProduct;
  let productReviews;
  const user = await getCurrentUser();
  const currentUserId = user?.id ?? null;

  try {
    databaseProduct = await getProductBySlug(slug);
    if (databaseProduct) {
      productReviews = await getProductReviews(databaseProduct.id);
    }
  } catch (error) {
    if (error instanceof AppError)
      return <p className="text-red-500 bsm wrapper my-10!">{getErrorMessage(error.code)}</p>;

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
      <ProductBottomSection
        reviews={productReviews}
        fullDescription={product.fullDescription}
        isSignedIn={user ? true : false}
        currentUserId={currentUserId}
        productId={product.id}
      />
    </div>
  );
}

export default ProductDetailsPage;
