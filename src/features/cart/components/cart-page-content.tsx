import { redirect } from "next/navigation";
import { getCurrentUser } from "../../auth/services/get-current-user";
import { mapCart } from "../mapper/cart-mapper";
import CartPage from "./cart-page";
import { getCartItems } from "../services/cart-services";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

async function CartPageContent() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  let databaseCart;
  try {
    databaseCart = await getCartItems();
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-16 md:mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  const cart = databaseCart.map((item) => mapCart(item));

  return (
    <div className="wrapper">
      <CartPage cart={cart} />
    </div>
  );
}

export default CartPageContent;
