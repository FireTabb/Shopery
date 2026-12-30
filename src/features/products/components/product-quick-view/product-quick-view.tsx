"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { DatabaseProduct } from "../../services/product-service";
import QuickViewPanel from "./quick-view-panel/quick-view-panel";
import { mapProduct } from "../../mapper/product.mapper";

type ProductResponse = {
  product: DatabaseProduct;
};

function ProductQuickView({ productId }: { productId: string }) {
  const {
    data: databaseProduct,
    isError,
    isPending,
    error,
  } = useQuery({
    queryKey: ["products", productId],
    queryFn: async () => {
      if (!productId) {
        throw new Error("Product ID is missing");
      }

      const { data } = await axios.get<ProductResponse>(`/api/products/${productId}`);
      return data.product;
    },

    enabled: !!productId,
    retry: 0,
  });

  if (isPending) {
    return <div>Loading product...</div>;
  }

  if (isError) {
    return <div>{error.message}</div>;
  }

  const product = mapProduct(databaseProduct);

  return (
    <div>
      <QuickViewPanel product={product} />
    </div>
  );
}

export default ProductQuickView;
