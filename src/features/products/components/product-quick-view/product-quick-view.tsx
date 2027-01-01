"use client";

import { useQuery } from "@tanstack/react-query";
import { productQueryOptions } from "../../queries/product-queries";
import QuickViewPanel from "./quick-view-panel/quick-view-panel";
import { mapProduct } from "../../mapper/product.mapper";
import QuickViewPanelSkeleton from "./quick-view-panel/quick-view-panel-skeleton";

function ProductQuickView({ productId }: { productId: string }) {
  const {
    data: databaseProduct,
    isError,
    isPending,
    error,
  } = useQuery(productQueryOptions(productId));

  if (isPending) {
    return <QuickViewPanelSkeleton />;
  }

  if (isError) {
    return <div>{error.message}</div>;
  }

  const product = mapProduct(databaseProduct);

  return <QuickViewPanel product={product} />;
}

export default ProductQuickView;
