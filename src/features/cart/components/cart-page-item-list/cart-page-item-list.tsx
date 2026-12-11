import { CartItem } from "../../types/cart";
import Image from "next/image";
import CartPageItemListQuantityButtons from "./cart-page-item-list-quantity-buttons";
import CartPageItemListRemoveButton from "./cart-page-item-list-remove-button";

type CartPageItemListProps = {
  cart: CartItem[];
};

function CartPageItemList({ cart }: CartPageItemListProps) {
  return (
    <div className="w-full lg:flex-1 bg-white rounded-2xl border border-gray-200 overflow-hidden">
      {/* Table Header (Hidden on mobile) */}
      {cart?.length !== 0 ? (
        <>
          <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 px-8 py-5 border-b border-gray-100 bg-gray-50/50">
            <span className="bts text-gray-500 uppercase tracking-wider">Product</span>
            <span className="bts text-gray-500 uppercase tracking-wider">Price</span>
            <span className="bts text-gray-500 uppercase tracking-wider">Quantity</span>
            <span className="bts text-gray-500 uppercase tracking-wider">Subtotal</span>
            <span className="w-8"></span> {/* Empty for remove button */}
          </div>

          {/* Cart Items */}
          <div className="flex flex-col">
            {/* TODO: Map through your cartItems array here */}
            {cart.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 items-center px-6 md:px-8 py-6 border-b border-gray-100 last:border-0 hover:bg-gray-50/30 transition-colors"
              >
                {/* Product Image & Name */}
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden relative shrink-0">
                    <Image
                      width={100}
                      height={100}
                      src={item.image?.imageUrl || "/images/default.png"}
                      alt={item.name}
                      className="w-full h-full object-contain mix-blend-multiply p-2"
                    />
                  </div>
                  <span className="bgr text-gray-900 font-medium">{item.name}</span>
                </div>

                {/* Unit Price */}
                <div>
                  <span className="bms text-gray-900">${item.price.toFixed(2)}</span>
                </div>

                {/* Quantity Selector */}
                <CartPageItemListQuantityButtons
                  productId={item.id}
                  currentQuantity={item.quantity}
                />

                {/* Subtotal (Price * Quantity) */}
                <div>
                  <span className="bms text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>

                {/* Remove Button */}
                <CartPageItemListRemoveButton productId={item.id} />
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="d1r w-full text-center">No Product In cart</div>
      )}
    </div>
  );
}

export default CartPageItemList;
