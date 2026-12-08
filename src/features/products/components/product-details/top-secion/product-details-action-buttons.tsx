"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import WishlistButton from "../../shared/wishlist-button";
import AddToCartButton from "../../shared/add-to-cart-button";

function ProductDetailsActionButtons({ productId }: { productId: string }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="flex items-center gap-4 mb-8">
      {/* Quantity Selector */}
      <div className="flex items-center border border-gray-200 rounded-full h-12 px-2">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>
        <input
          type="text"
          value={quantity}
          readOnly
          className="w-10 text-center bmr text-gray-900 bg-transparent outline-none"
        />
        <button
          onClick={() => setQuantity(quantity + 1)}
          className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Add to Cart Button */}
      <AddToCartButton />

      {/* Wishlist Button */}
      <WishlistButton productId={productId} size="lg" />
    </div>
  );
}

export default ProductDetailsActionButtons;
