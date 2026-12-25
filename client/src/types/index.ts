export type UserRole = "admin" | "manager" | "cashier" | "inventory" | "accountant";

export type SaleType = "cash" | "card" | "credit" | "installment" | "mixed";

export type PurchaseOrderStatus =
  | "draft"
  | "ordered"
  | "partial"
  | "received"
  | "cancelled";

export interface ApiListResponse<T> {
  success: boolean;
  data: T[];
  message?: string;
}
