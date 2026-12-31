import { Check, X } from "lucide-react";
import { OrderStatus } from "../../../type/order";

type OrderDetailsOrderProgressProps = {
  status: OrderStatus;
};

const steps: { id: OrderStatus; label: string }[] = [
  { id: "received", label: "Order received" },
  { id: "processing", label: "Processing" },
  { id: "on_the_way", label: "On the way" },
  { id: "delivered", label: "Completed" },
];

function OrderDetailsOrderProgress({ status }: OrderDetailsOrderProgressProps) {
  if (status === "cancelled") {
    return (
      <div className="py-6 sm:py-8 border-t border-gray-100">
        <div className="flex flex-col items-center justify-center py-6 px-4 rounded-xl bg-red-50 border border-red-100">
          <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center">
            <X className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="bms text-red-600 mt-3">Order Cancelled</span>
          <span className="bsr text-red-400 mt-1 text-center">This order has been cancelled.</span>
        </div>
      </div>
    );
  }

  const activeIndex = steps.findIndex((step) => step.id === status);
  const isDelivered = status === "delivered";

  return (
    <div className="py-6 sm:py-8 border-t border-gray-100">
      <div className="grid grid-cols-4">
        {steps.map((step, idx) => {
          const isDone = idx < activeIndex || isDelivered;
          const isActiveOrDone = idx <= activeIndex;
          const showCheck = isDone || idx === 0;
          const isLast = idx === steps.length - 1;

          return (
            <div key={step.id} className="relative flex flex-col items-center">
              {!isLast && (
                <div className="absolute top-4.5 left-1/2 w-full h-1 -translate-y-1/2 z-0 flex">
                  {idx < activeIndex || isDelivered ? (
                    <div className="w-full h-full bg-primary" />
                  ) : idx === activeIndex ? (
                    <>
                      <div className="w-1/2 h-full bg-primary" />
                      <div className="w-1/2 h-full bg-gray-200" />
                    </>
                  ) : (
                    <div className="w-full h-full bg-gray-200" />
                  )}
                </div>
              )}

              <div
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center shrink-0 bts ${
                  isActiveOrDone
                    ? "bg-primary text-white"
                    : "bg-white border-2 border-dashed border-primary text-gray-600"
                }`}
              >
                {showCheck ? <Check className="w-5 h-5 stroke-[2.5]" /> : `0${idx + 1}`}
              </div>

              <span
                className={`btm sm:bsm mt-2 sm:mt-3 text-center px-1 ${
                  isActiveOrDone ? "text-primary" : "text-gray-700"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default OrderDetailsOrderProgress;