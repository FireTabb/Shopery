import type { DatabaseOrderBaseInfo } from "../services/orders-services";
import type { OrderBaseInfo, OrderStatus } from "../type/order";
import { formatDate } from "@/src/lib/format-date";

export function mapOrderBaseInfo(row: DatabaseOrderBaseInfo): OrderBaseInfo {
  return {
    id: row.id,
    finalTotal: row.final_total,
    orderNumber: row.order_number,
    orderItemCount: row.total_products,
    createdAt: formatDate(row.created_at),
    OrderStatus: row.status as OrderStatus,
  };
}
