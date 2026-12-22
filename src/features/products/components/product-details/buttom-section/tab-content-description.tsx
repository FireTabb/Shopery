'use client'

import Image from "next/image";

type TabContentDescriptionProps = {
  fullDescription: string | null;
};

function TabContentDescription({ fullDescription }: TabContentDescriptionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
      {/* Left Column: Text & Features */}
      <div className="flex flex-col gap-6">
        {fullDescription?.split(".").map((sentence, key) => (
          <p key={key} className="bmr text-gray-500 leading-relaxed mt-2">
            {sentence}
          </p>
        ))}
      </div>

      {/* Right Column: Image & Feature Boxes */}
      <div className="flex flex-col gap-6">
        <div className="relative w-full h-75 flex justify-center lg:h-100 rounded-xl overflow-hidden bg-gray-50">
          <Image
            src={"/images/default.png"}
            width="500"
            height="300"
            alt="Delivery"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default TabContentDescription;
