"use client";

import { Lock } from "lucide-react";
import { useFormContext, useFormState } from "react-hook-form";
import { CheckoutFormValues } from "../../schema/checkout-schema";
import { Spinner } from "@/src/components/ui/Spinner";

function CheckoutSubmitButton() {
  const { control } = useFormContext<CheckoutFormValues>();
  const { isSubmitting } = useFormState({ control });

  return isSubmitting ? (
    <Spinner />
  ) : (
    <button
      type="submit"
      disabled={isSubmitting}
      className="w-full h-14 bg-primary text-white rounded-full bms flex items-center justify-center gap-2 hover:bg-hard-primary transition-all shadow-lg shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      Place Order
      <Lock className="w-4 h-4" />
    </button>
  );
}

export default CheckoutSubmitButton;
