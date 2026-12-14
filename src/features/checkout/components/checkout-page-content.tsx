import { redirect } from "next/navigation";
import { getCurrentUser } from "../../auth/services/get-current-user";
import CheckoutPage from "./checkout-page";
import CheckoutPageOrderSummary from "./checkout-page-order-summary/checkout-page-order-summary";
import { getCartItems } from "../../cart/services/cart-services";

async function CheckoutPageContent() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const databaseCart = await getCartItems();
  if (!databaseCart || databaseCart?.length === 0) {
    redirect("/cart");
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      <CheckoutPage orderSummary={<CheckoutPageOrderSummary />} />
    </div>
  );
}

export default CheckoutPageContent;
