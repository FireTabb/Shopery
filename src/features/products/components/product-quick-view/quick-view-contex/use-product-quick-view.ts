"use client";

import { useContext } from "react";
import { ProductQuickViewContext } from "./product-quick-view-context";

export function useProductQuickView() {
  const context = useContext(ProductQuickViewContext);

  if (!context) {
    throw new Error("useProductQuickView must be used within ProductQuickViewProvider");
  }

  return context;
}
