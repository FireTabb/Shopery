import { CartItem } from "../types/cart";
import CartPageItemList from "./cart-page-item-list/cart-page-item-list";
import CartPageSummary from "./cart-page-summary/cart-page-summary";

type CartPageProps = {
  cart: CartItem[];
};

function CartPage({ cart }: CartPageProps) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      {/* Page Title */}
      <h2 className="h5s text-center text-gray-900 mb-10">My Shopping Cart</h2>

      {cart.length !== 0 ? (
        <div className="flex flex-col 2xl:flex-row gap-8 items-start">
          {/* =========================================
          Left Section: Cart Items List
          ========================================= */}
          <CartPageItemList cart={cart} />

          {/* =========================================
          Right Section: Cart summary
          ========================================= */}
          <CartPageSummary />
        </div>
      ) : (
        <div className="d1r w-full text-center">No Product In cart</div>
      )}
    </div>
  );
}

export default CartPage;
