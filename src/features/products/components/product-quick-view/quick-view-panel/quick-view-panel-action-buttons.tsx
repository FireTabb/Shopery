"use client";

import { Minus, Plus, ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";

function QuickViewPanelActionButtons() {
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
      <button className="flex-1 h-12 bg-primary text-white rounded-full bms flex items-center justify-center gap-2 hover:bg-hard-primary transition-colors">
        Add to Cart
        <ShoppingCart className="w-5 h-5" />
      </button>

      {/* Wishlist Button */}
      <button className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:border-primary hover:text-primary transition-colors">
        <Heart className="w-5 h-5" />
      </button>
    </div>
  );
}

export default QuickViewPanelActionButtons;
