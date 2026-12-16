import type { DatabaseOrder } from "../services/orders-services";
import type { Order, OrderStatus, PaymentStatus } from "../type/order";
import { formatDate } from "@/src/lib/format-date";

export function mapOrder(order: DatabaseOrder): Order {
  return {
    id: order.id,
    pricing: {
      finalTotal: order.final_total,
      discountAmount: order.discount_amount,
      originalTotal: order.original_total,
      shippingAmount: order.shipping_amount,
      subtotal: order.subtotal,
    },
    customer: {
      email: order.email,
      firstName: order.first_name,
      lastName: order.last_name,
      phone: order.phone,
    },
    billingAddress: {
      countryRegion: order.country_region,
      companyName: order.company_name,
      state: order.state,
      streetAddress: order.street_address,
      zipCode: order.zip_code,
    },
    OrderStatus: order.status as OrderStatus,
    createdAt: formatDate(order.created_at),
    paymentMethod:
      order.payment_method === "cash_on_delivery" ? "cash on delivery" : order.payment_method,
    paymentStatus: order.payment_status as PaymentStatus,
    updatedAt: order.updated_at,
    notes: order.order_notes,
    orderNumber: order.order_number,
  };
}
