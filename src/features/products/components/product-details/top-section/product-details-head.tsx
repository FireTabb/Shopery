import type { Product } from "../../../types/product";
import ProductRating from "../../shared/product-rating";

type ProductDetailslHeadProps = {
  product: Product;
};

function ProductDetailslHead({ product }: ProductDetailslHeadProps) {
  return (
    <>
      {/* Header: Title & Stock Status */}
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <h2 className="h4s text-gray-900">{product.name}</h2>
        {product.stockQuantity && (
          <span className="bts text-primary bg-primary/10 px-2 py-1 rounded-md">In Stock</span>
        )}
      </div>

      {/* Rating & SKU */}
      <ProductRating rating={product.rating} reviewCount={product.reviewCount} size={23} />

      {/* Pricing Section */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {product.discountedPrice && (
          <>
            <span className="blm text-gray-400 line-through">${product.price}</span>
            <span className="bxm text-primary">${product.discountedPrice}</span>
            <span className="bss text-red-500 bg-red-50 px-2 py-1 rounded-md">
              {product.discountPercentage}% Off
            </span>
          </>
        )}

        {!product.discountedPrice && <span className="bxm text-primary">${product.price}</span>}
      </div>

      {/* Brand & Share Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div className="flex items-center gap-2">
          <span className="bms text-gray-900">Brand:</span>
          <span className="bsr text-gray-500">{product.brand.name}</span>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <span className="bss text-gray-900">Share items:</span>
          <button className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center hover:bg-hard-primary transition-colors">
            <div className="w-4 h-4">F</div>
          </button>
          <button className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
            <div className="w-4 h-4">T</div>
          </button>
          <button className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
            <div className="w-4 h-4">P</div> {/* Placeholder for Pinterest */}
          </button>
          <button className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
            <div className="w-4 h-4">I</div>
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductDetailslHead;
