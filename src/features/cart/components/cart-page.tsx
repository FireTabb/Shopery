import { CartItem } from "../types/cart";
import CartPageItemList from "./cart-page-item-list/cart-page-item-list";
import CartPageSummary from "./cart-page-summary/cart-page-summary";

type CartPageProps = {
  cart: CartItem[];
};

function CartPage({ cart }: CartPageProps) {
  return (
    <div className="w-full px-4 py-8 sm:py-12">
      <h2 className="h5s text-center text-gray-900 mb-6 md:mb-10">My Shopping Cart</h2>

      {cart.length !== 0 ? (
        <div className="flex flex-col 2xl:flex-row gap-6 lg:gap-8 items-start">
          <CartPageItemList cart={cart} />
          <CartPageSummary />
        </div>
      ) : (
        <div className="font-poppins text-gray-9 font-normal w-full text-center text-3xl sm:text-4xl md:text-5xl lg:text-[72px]">
          No Product In cart
        </div>
      )}
    </div>
  );
}

export default CartPage;
