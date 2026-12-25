export const PERMISSIONS = {
  DASHBOARD_VIEW: "dashboard.view",
  POS_SELL: "pos.sell",
  POS_HOLD: "pos.hold",
  POS_DISCOUNT: "pos.discount",
  SALES_VIEW: "sales.view",
  PRODUCTS_MANAGE: "products.manage",
  INVENTORY_MANAGE: "inventory.manage",
  PURCHASES_MANAGE: "purchases.manage",
  SUPPLIERS_MANAGE: "suppliers.manage",
  CUSTOMERS_MANAGE: "customers.manage",
  CASH_MANAGE: "cash.manage",
  STAFF_MANAGE: "staff.manage",
  BRANCHES_MANAGE: "branches.manage",
  REPORTS_VIEW: "reports.view",
  SETTINGS_MANAGE: "settings.manage",
  MARKETING_SEND: "marketing.send",
  BACKUP_MANAGE: "backup.manage",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];
