import React from "react";

type tab = "descriptions" | "feedback";

type TabNavigationProps = {
  activeTab: string;
  onActive: (activate: tab) => void;
};

function TabNavigation({ activeTab, onActive }: TabNavigationProps) {
  return (
    <>
      {/* Tab Navigation */}
      <div className="flex items-center justify-center border-b border-gray-200 mb-8 gap-8">
        <button
          type="button"
          onClick={() => onActive("descriptions")}
          className={`pb-4 bms transition-colors relative ${
            activeTab === "descriptions" ? "text-primary" : "text-gray-500 hover:text-gray-900"
          }`}
        >
          Descriptions
          {activeTab === "descriptions" && (
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"></span>
          )}
        </button>

        <button
          type="button"
          onClick={() => onActive("feedback")}
          className={`pb-4 bms transition-colors relative ${
            activeTab === "feedback" ? "text-primary" : "text-gray-500 hover:text-gray-900"
          }`}
        >
          Customer Feedback
          {activeTab === "feedback" && (
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary"></span>
          )}
        </button>
      </div>
    </>
  );
}

export default TabNavigation;
