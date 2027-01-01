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
      <div className="flex flex-col">
        {cart.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-2 md:grid-cols-12 gap-4 items-center px-4 md:px-8 py-4 md:py-6 border-b border-gray-100 last:border-0 hover:bg-gray-50/30 transition-colors"
          >
            <div className="col-span-2 md:col-span-12 flex items-center gap-4 md:gap-5 min-w-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-xl overflow-hidden relative shrink-0">
                <Image
                  width={100}
                  height={100}
                  src={item.image?.imageUrl || "/images/default.png"}
                  alt={item.name}
                  className="w-full h-full object-contain mix-blend-multiply p-2"
                />
              </div>
              <span className="bgr text-gray-900 font-medium wrap-break-word">{item.name}</span>
            </div>

            <div className="md:col-span-2">
              <span className="bts text-gray-500 uppercase block mb-1">Price</span>
              {item.discountedPrice ? (
                <span className="flex flex-wrap items-center gap-1">
                  <span className="bms text-gray-900">${item.discountedPrice.toFixed(2)}</span>
                  <span className="bsr text-gray-400 line-through">${item.price.toFixed(2)}</span>
                </span>
              ) : (
                <span className="bms text-gray-900">${item.price.toFixed(2)}</span>
              )}
            </div>

            <div className="md:col-span-4">
              <span className="bts text-gray-500 uppercase block mb-1">Quantity</span>
              <CartPageItemListQuantityButtons
                productId={item.id}
                currentQuantity={item.quantity}
              />
            </div>

            <div className="md:col-span-3">
              <span className="bts text-gray-500 uppercase block mb-1">Subtotal</span>
              <span className="bms text-gray-900">
                ${((item.discountedPrice ?? item.price) * item.quantity).toFixed(2)}
              </span>
            </div>

            <div className="md:col-span-3 flex justify-end">
              <CartPageItemListRemoveButton productId={item.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CartPageItemList;
