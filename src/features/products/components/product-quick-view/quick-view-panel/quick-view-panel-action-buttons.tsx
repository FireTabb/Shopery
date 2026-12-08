"use client";
import { Minus, Plus } from "lucide-react";
import AddToCardButton from "../../shared/add-to-cart-button";
import WishlistButton from "../../shared/wishlist-button";

function QuickViewPanelActionButtons({ productId }: { productId: string }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      {/* Quantity Selector */}
      <div className="flex items-center border border-gray-200 rounded-full h-12 px-2">
        <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary transition-colors">
          <Minus className="w-4 h-4" />
        </button>
        <input
          type="text"
          readOnly
          className="w-10 text-center bmr text-gray-900 bg-transparent outline-none"
        />
        <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary transition-colors">
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Add to Cart Button */}
      <AddToCardButton />

      {/* Wishlist Button */}
      <WishlistButton productId={productId} size="lg" />
    </div>
  );
}

export default QuickViewPanelActionButtons;
