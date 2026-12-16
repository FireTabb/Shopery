"use client";

import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import CheckoutPageBillingInfoForm from "./checkout-page-billing-info/checkout-page-billing-info-form";
import { checkoutSchema, CheckoutFormValues } from "../schema/checkout-schema";
import { createOrderAction } from "../actions/create-order-action";
import { redirect } from "next/navigation";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

type Props = { orderSummary: React.ReactNode };

export default function CheckoutClientForm({ orderSummary }: Props) {
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit: SubmitHandler<CheckoutFormValues> = async (values) => {
    const result = await createOrderAction(values);
    if (!result.success) {
      form.setError("root.server", { message: getErrorMessage(result.error?.code) });
    }
    if (result.success) {
      redirect("/profile/orders");
    }
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col lg:flex-row gap-8 items-start"
      >
        <CheckoutPageBillingInfoForm />
        {orderSummary}
      </form>
    </FormProvider>
  );
}
