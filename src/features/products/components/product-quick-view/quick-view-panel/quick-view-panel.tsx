import { useEffect } from "react";
import type { Product } from "../../../types/product";
import { X } from "lucide-react";
import { useProductQuickView } from "../quick-view-contex/use-product-quick-view";
import QuickViewPanelGallery from "./quick-view-panel-gallery";
import QuickViewPanelHead from "./quick-view-panel-head";
import QuickViewPanelActionButtons from "./quick-view-panel-action-buttons";

interface ProductQuickViewProps {
  product: Product;
}

function QuickViewPanel({ product }: ProductQuickViewProps) {
  const { closeQuickView } = useProductQuickView();
  // =========================================
  // Logic Placeholders (State Management)
  // =========================================

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeQuickView]);

  return (
    // Overlay - Covers the whole screen and closes on outside click
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={closeQuickView}
    >
      {/* Modal Container - Stops propagation so clicking inside doesn't close it */}
      <div
        className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl flex flex-col lg:flex-row overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* =========================================
            Close Button
            ========================================= */}
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full text-gray-500 hover:text-red-500 hover:bg-gray-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* =========================================
            Left Section: Image Gallery
            ========================================= */}
        <QuickViewPanelGallery images={product.images} />

        {/* =========================================
            Right Section: Product Details
            ========================================= */}
        <div className="w-full lg:w-1/2 p-6 lg:p-8 flex flex-col justify-center">
          <QuickViewPanelHead product={product} />

          <hr className="border-gray-100 mb-6" />

          {/* Description */}
          <p className="bmr text-gray-500 mb-8 leading-relaxed">{product.description}</p>

          {/* Action Buttons: Add to Cart & Wishlist */}
          <QuickViewPanelActionButtons productId={product.id} />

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

export default QuickViewPanel;
