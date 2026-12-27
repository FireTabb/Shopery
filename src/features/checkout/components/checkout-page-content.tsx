import { redirect } from "next/navigation";

import { getCurrentUser } from "../../auth/services/get-current-user";
import { getCartItems } from "../../cart/services/cart-services";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

import CheckoutPage from "./checkout-page";
import CheckoutPageOrderSummary from "./checkout-page-order-summary/checkout-page-order-summary";

async function CheckoutPageContent() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  let databaseCart;

  try {
    databaseCart = await getCartItems();
  } catch (error) {
    if (error instanceof AppError) {
      return (
        <section className="wrapper mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );
    }

    throw error;
  }

  if (databaseCart.length === 0) {
    redirect("/cart");
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      <CheckoutPage orderSummary={<CheckoutPageOrderSummary databaseCart={databaseCart} />} />
    </div>
  );
}

export default CheckoutPageContent;
