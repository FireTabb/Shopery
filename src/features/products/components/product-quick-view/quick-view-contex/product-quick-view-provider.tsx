"use client";

import { useState } from "react";
import { ProductQuickViewContext } from "./product-quick-view-context";
import ProductQuickView from "../product-quick-view";

function ProductQuickViewProvider({ children }: { children: React.ReactNode }) {
  const [productId, setProductId] = useState<string | null>(null);

  function openQuickView(id: string) {
    setProductId(id);
  }

  function closeQuickView() {
    setProductId(null);
  }

  return (
    <ProductQuickViewContext.Provider
      value={{
        productId,
        openQuickView,
        closeQuickView,
      }}
    >
      {productId && <ProductQuickView productId={productId} />}
      {children}
    </ProductQuickViewContext.Provider>
  );
}

export default ProductQuickViewProvider;
