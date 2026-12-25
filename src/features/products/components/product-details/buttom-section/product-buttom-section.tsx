"use client";

import { useState } from "react";
import TabNavigation from "./tab-navigation";
import TabContent from "./tab-content";
import { Review } from "@/src/features/reviews/types/review";

type ProductButtomSectionProps = {
  fullDescription: string | null;
  reviews: Review[] | undefined;
  isSignedIn: boolean;
  productId: string;
  currentUserId: string | null;
};

function ProductButtomSection({
  fullDescription,
  reviews,
  isSignedIn,
  productId,
  currentUserId,
}: ProductButtomSectionProps) {
  // Tab state management
  const [activeTab, setActiveTab] = useState<"descriptions" | "feedback">("descriptions");
  return (
    <div className="w-full">
      <TabNavigation activeTab={activeTab} onActive={setActiveTab} />
      <TabContent
        reviews={reviews}
        activeTab={activeTab}
        fullDescription={fullDescription}
        isSignedIn={isSignedIn}
        productId={productId}
        currentUserId={currentUserId}
      />
    </div>
  );
}

export default ProductButtomSection;
