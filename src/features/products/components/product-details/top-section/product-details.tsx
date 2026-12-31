import type { Product } from "../../../types/product";
import ProductDetailsGallery from "./product-details-gallery";
import ProductDetailsHead from "./product-details-head";
import ProductDetailsActionButtons from "./product-details-action-buttons";

interface ProductQuickViewProps {
  product: Product;
}

function ProductDetails({ product }: ProductQuickViewProps) {
  return (
    <div className="w-full">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 mb-8 lg:mb-16">
        {/* =========================================
            Left Section: Image Gallery
            ========================================= */}
        <ProductDetailsGallery images={product.images} />

        {/* =========================================
            Right Section: Product Details
            ========================================= */}
        <div className="w-full lg:w-1/2 p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
          <ProductDetailsHead product={product} />

          <hr className="border-gray-100 mb-6" />

          {/* Description */}
          <p className="bmr text-gray-500 mb-8 leading-relaxed">{product.description}</p>

          {/* Action Buttons: Add to Cart & Wishlist */}
          <ProductDetailsActionButtons productId={product.id} />

          <hr className="border-gray-100 mb-6" />

          {/* Meta Data: Category & Tags */}
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-2">
              <span className="bms text-gray-900 w-20 shrink-0">Category:</span>
              <span className="bmr text-gray-500">{product.category.name}</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="bms text-gray-900 w-20 shrink-0">Tag:</span>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bmr text-gray-500 hover:text-primary cursor-pointer transition-colors"
                  >
                    {tag.name + ","}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
