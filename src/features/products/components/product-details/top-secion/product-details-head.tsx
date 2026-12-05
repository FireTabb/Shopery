import { Star } from "lucide-react";
import type { Product } from "../../../types/product";

type ProductDetailslHeadProps = {
  product: Product;
};

function ProductDetailslHead({ product }: ProductDetailslHeadProps) {
  return (
    <>
      {/* Header: Title & Stock Status */}
      <div className="flex items-center gap-3 mb-2">
        <h2 className="h4s text-gray-900">{product.name}</h2>
        {product.stockQuantity && (
          <span className="bts text-primary bg-primary/10 px-2 py-1 rounded-md">In Stock</span>
        )}
      </div>

      {/* Rating & SKU */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < product.rating ? "fill-[#FFB800] text-[#FFB800]" : "fill-gray-200 text-gray-200"}`}
            />
          ))}
          <span className="bsr text-gray-500 ml-1">{product.reviewsCount || ""} Review</span>
        </div>
        <span className="bsr text-gray-400">•</span>
      </div>

      {/* Pricing Section */}
      <div className="flex items-center gap-3 mb-6">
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
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="bms text-gray-900">Brand:</span>
          <span className="bsr text-gray-500">{product.brand.name}</span>
        </div>

        <div className="flex items-center gap-3">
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
