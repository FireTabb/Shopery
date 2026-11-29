import { createContext } from "react";

type ProductQuickViewContextType = {
  productId: string | null;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
};

export const ProductQuickViewContext = createContext<ProductQuickViewContextType | null>(null);
