import axios from "axios";
import type { DatabaseProduct } from "../services/product-service";

type ProductResponse = {
  product: DatabaseProduct;
};

export const productQueryOptions = (productId: string) => ({
  queryKey: ["products", productId] as const,

  queryFn: async () => {
    const { data } = await axios.get<ProductResponse>(`/api/products/${productId}`);

    return data.product;
  },

  staleTime: 30 * 1000,
});
