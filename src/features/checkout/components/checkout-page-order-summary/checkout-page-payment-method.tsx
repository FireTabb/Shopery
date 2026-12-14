"use client";

import { useFormContext } from "react-hook-form";
import { CheckoutFormValues } from "../../schema/checkout-schema";

function CheckoutPagePaymentMethod() {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();

  return (
    <div className="flex flex-col gap-4 mb-8">
      {/* Option 1: Cash on Delivery */}
      <label className="flex items-center gap-3 cursor-pointer group">
        <input
          {...register("paymentMethod")}
          type="radio"
          name="paymentMethod"
          value="cash_on_delivery"
          required
          className="w-5 h-5 accent-primary cursor-pointer"
          defaultChecked
        />
        <span className="bmr text-gray-900 group-hover:text-primary transition-colors">
          Cash on Delivery
        </span>
      </label>

      {/* Option 2: online */}
      <label className="flex items-center gap-3 cursor-pointer group">
        <input
          {...register("paymentMethod")}
          type="radio"
          name="paymentMethod"
          value="online"
          className="w-5 h-5 accent-primary cursor-pointer"
        />
        <span className="bmr text-gray-900 group-hover:text-primary transition-colors">online</span>
      </label>

      {errors.paymentMethod && (
        <p className="text-sm text-red-500">{errors.paymentMethod.message}</p>
      )}

      {errors.root && <p className="text-sm text-red-500">{errors.root.server.message}</p>}
    </div>
  );
}

export default CheckoutPagePaymentMethod;
