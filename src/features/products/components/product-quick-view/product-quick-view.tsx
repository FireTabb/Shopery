"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { DatabaseProduct } from "../../services/product-service";

type ProductResponse = {
  product: DatabaseProduct;
};

function ProductQuickView({ productId }: { productId: string }) {
  const {
    data: product,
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
  });

  if (isPending) {
    return <div>Loading product...</div>;
  }

  if (isError) {
    return <div>{error.message}</div>;
  }

  return <div>{product.name}</div>;
}

export default ProductQuickView;
