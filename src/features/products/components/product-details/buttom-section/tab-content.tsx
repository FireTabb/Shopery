import React from "react";
import { Product } from "../../../types/product";
import TabContentDescription from "./tab-content-description";

type TabContentProps = {
  activeTab: string;
  fullDescription: string | null;
};

function TabContent({ activeTab, fullDescription }: TabContentProps) {
  return (
    <>
      {/* Tab Content */}
      <div className="w-full">
        {/* Descriptions Tab */}
        {activeTab === "descriptions" && (
          <TabContentDescription fullDescription={fullDescription} />
        )}

        {/* Customer Feedback Tab (Empty as requested) */}
        {activeTab === "feedback" && (
          <div className="w-full py-10 flex items-center justify-center">
            <span className="bmr text-gray-400">
              Customer Feedback content will be implemented here.
            </span>
          </div>
        )}
      </div>
    </>
  );
}

export default TabContent;
