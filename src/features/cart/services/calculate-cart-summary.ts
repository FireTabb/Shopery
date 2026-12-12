import { DatabaseCartSummary } from "./get-cart-summary";

export type CartSummary = {
  subtotal: number;
  shipping: number;
  discount: number;
  originalTotal: number;
  finalTotal: number;
};

const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 8;

export function calculateCartSummary(cartItems: DatabaseCartSummary[]): CartSummary {
  const subtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const discount = cartItems.reduce((total, item) => {
    const productDiscount = (item.product.price * (item.product.discount_percentage ?? 0)) / 100;

    return total + productDiscount * item.quantity;
  }, 0);

  const discountedSubtotal = subtotal - discount;

  const shipping = discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;

  const originalTotal = subtotal + shipping;
  const finalTotal = discountedSubtotal + shipping;

  return {
    subtotal,
    shipping,
    discount,
    originalTotal,
    finalTotal,
  };
}
