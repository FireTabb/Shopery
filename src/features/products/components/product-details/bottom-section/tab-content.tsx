"use client";

import { Review } from "@/src/features/reviews/types/review";
import TabContentDescription from "./tab-content-description";
import TabContentFeedback from "./tab-content-feedback";

type TabContentProps = {
  activeTab: string;
  fullDescription: string | null;
  reviews: Review[] | undefined;
  isSignedIn: boolean;
  productId: string;
  currentUserId: string | null;
};

function TabContent({
  activeTab,
  fullDescription,
  reviews,
  isSignedIn,
  productId,
  currentUserId,
}: TabContentProps) {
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
            <TabContentFeedback
              currentUserId={currentUserId}
              productId={productId}
              reviews={reviews}
              isSignedIn={isSignedIn}
            />
          </div>
        )}
      </div>
    </>
  );
}

export default TabContent;
