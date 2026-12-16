export type OrderStatus = "received" | "processing" | "on_the_way" | "delivered" | "cancelled";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type PaymentMethod = "cash_on_delivery" | "online";

export type OrderBaseInfo = {
  id: string;
  orderNumber: string;
  createdAt: string;
  finalTotal: number;
  OrderStatus: OrderStatus;
  orderItemCount: number;
};

export type Order = {
  id: string;
  orderNumber: string;

  OrderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;

  createdAt: string;
  updatedAt: string;

  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };

  billingAddress: {
    companyName: string | null;
    streetAddress: string;
    countryRegion: string;
    state: string;
    zipCode: string;
  };

  pricing: {
    subtotal: number;
    shippingAmount: number;
    discountAmount: number;
    originalTotal: number;
    finalTotal: number;
  };

  notes: string | null;
};
