import { Star } from "lucide-react";
import type { Product } from "../../../types/product";

type QuickViewPanelHeadProps = {
  product: Product;
};

function QuickViewPanelHead({ product }: QuickViewPanelHeadProps) {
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
          <span className="blm text-gray-400 line-through">${product.price}</span>
        )}
        <span className="bxm text-primary">${product.discountedPrice}</span>
        {product.discountPercentage && (
          <span className="bss text-red-500 bg-red-50 px-2 py-1 rounded-md">
            {product.discountPercentage}% Off
          </span>
        )}
      </div>
    </>
  );
}

export default QuickViewPanelHead;
