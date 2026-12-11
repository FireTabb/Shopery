import { redirect } from "next/navigation";
import { getCurrentUser } from "../../auth/services/get-current-user";
import { mapCart } from "../mapper/cart-mapper";
import CartPage from "./cart-page";
import { getCartItems } from "../services/cart-services";

async function CartPageContent() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }
  
  const databaseCart = await getCartItems();
  const cart = databaseCart.map((item) => mapCart(item));

  return (
    <div className="wrapper">
      <CartPage cart={cart} />
    </div>
  );
}

export default CartPageContent;
