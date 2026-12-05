"use client";

import { useState } from "react";
import TabNavigation from "./tab-navigation";
import TabContent from "./tab-content";
import { Product } from "../../../types/product";

type ProductButtomSectionProps = {
  fullDescription: string | null;
};

function ProductButtomSection({ fullDescription }: ProductButtomSectionProps) {
  // Tab state management
  const [activeTab, setActiveTab] = useState<"descriptions" | "feedback">("descriptions");
  return (
    <div className="w-full">
      <TabNavigation activeTab={activeTab} onActive={setActiveTab} />
      <TabContent activeTab={activeTab} fullDescription={fullDescription} />
    </div>
  );
}

export default ProductButtomSection;
