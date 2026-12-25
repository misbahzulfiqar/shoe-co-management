import Image from "next/image";
import { inventoryTypes } from "@/lib/epos/mockData";
import { IconDashboard, IconSave } from "./icons";

function RibbonImg({ src }: { src: string }) {
  return <Image src={src} alt="" width={32} height={32} unoptimized />;
}

export type RibbonAction =
  | "new-sale"
  | "payment"
  | "cash-sale"
  | "customer-sale"
  | "refund"
  | "inprogress"
  | "installment"
  | "sale-history"
  | "inprogress-history"
  | "cash-register"
  | "customer-add"
  | "customer-modify"
  | "customer-accounts"
  | "customer-history"
  | "customer-lookup"
  | "order"
  | "print-order"
  | "order-new"
  | "order-find-supplier"
  | "order-find-customer"
  | "order-out-of-stock"
  | "order-save"
  | "order-auto-order"
  | "supplier-add"
  | "supplier-modify"
  | "supplier-payment"
  | "supplier-history"
  | "inventory-add"
  | "inventory-modify"
  | "inventory-delete"
  | "inventory-functions"
  | "inventory-adjust"
  | "inventory-history";

export type RibbonButton = {
  label: string;
  icon: React.ReactNode;
  action?: RibbonAction;
  report?: string;
};

export type RibbonGroup = {
  caption?: string;
  buttons?: RibbonButton[];
  checks?: string[];
  checkIcons?: string[];
  checksRight?: string[];
  categoryGrid?: boolean;
};

const inventoryCategoryGroup: RibbonGroup = {
  caption: "Inventory Categories",
  categoryGrid: true,
  checks: ["All Inventories", ...inventoryTypes],
};

export const TABS = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard" },
  { id: "sales", label: "Sales", href: "/pos" },
  { id: "customers", label: "Customers", href: "/customers" },
  { id: "inventory", label: "Inventory", href: "/inventory" },
  { id: "supplier", label: "Supplier", href: "/suppliers" },
  { id: "order", label: "Order", href: "/purchases" },
  { id: "reports", label: "Reports", href: "/reports" },
  { id: "admin", label: "Admin", href: "/settings" },
] as const;

export function tabFromPath(pathname: string) {
  if (pathname.startsWith("/pos") || pathname.startsWith("/sales")) return "sales";
  if (pathname.startsWith("/customers")) return "customers";
  if (pathname.startsWith("/inventory") || pathname.startsWith("/products") || pathname.startsWith("/categories")) {
    return "inventory";
  }
  if (pathname.startsWith("/suppliers")) return "supplier";
  if (pathname.startsWith("/purchases")) return "order";
  if (pathname.startsWith("/reports")) return "reports";
  if (pathname.startsWith("/settings") || pathname.startsWith("/staff") || pathname.startsWith("/branches") || pathname.startsWith("/cash") || pathname.startsWith("/marketing")) {
    return "admin";
  }
  return "dashboard";
}

const layoutGroup: RibbonGroup = {
  caption: "Layout",
  buttons: [{ label: "Save Layout", icon: <RibbonImg src="/icons/save-layout.ico" /> }],
  checks: ["Restore Layout", "Default Layout"],
  checkIcons: ["/icons/restore-layout.ico", "/icons/default-layout.ico"],
};

const scannerGroup: RibbonGroup = {
  caption: "Scanner",
  buttons: [{ label: "Disconnected", icon: <RibbonImg src="/icons/scanner-disconnected.ico" /> }],
};

export const RIBBONS: Record<string, RibbonGroup[]> = {
  dashboard: [
    {
      caption: "Toggle Buttons",
      buttons: [
        { label: "Dashboard", icon: <IconDashboard /> },
        { label: "Stock Transfer", icon: <RibbonImg src="/icons/stock-check.ico" /> },
        { label: "New Sale", icon: <RibbonImg src="/icons/new-sale.ico" />, action: "new-sale" },
        { label: "Cash Register", icon: <RibbonImg src="/icons/cash-register.ico" /> },
        { label: "Print Receipts", icon: <RibbonImg src="/icons/print-receipt.ico" /> },
      ],
    },
    layoutGroup,
    scannerGroup,
  ],
  sales: [
    {
      caption: "Sale",
      buttons: [
        { label: "New Sale", icon: <RibbonImg src="/icons/sale-new.ico" />, action: "new-sale" },
        { label: "Save", icon: <RibbonImg src="/icons/save-sale.ico" /> },
        { label: "Cancel", icon: <RibbonImg src="/icons/cancel-sale.ico" />, action: "new-sale" },
      ],
    },
    {
      caption: "Search Columns",
      checks: ["(Select All)", "Product Name", "Barcode", "Description"],
    },
    {
      caption: "Sale Types",
      buttons: [
        { label: "Cash Sale", icon: <RibbonImg src="/icons/cash-sale.ico" />, action: "cash-sale" },
        { label: "Customer Sale", icon: <RibbonImg src="/icons/customer-sale.ico" />, action: "customer-sale" },
        { label: "Refund Invoice", icon: <RibbonImg src="/icons/invoice-refund.ico" />, action: "refund" },
        { label: "In-Progress Sale", icon: <RibbonImg src="/icons/in-progress-sale.ico" />, action: "inprogress" },
        { label: "Payment Installment", icon: <RibbonImg src="/icons/payment-installments.ico" />, action: "installment" },
      ],
    },
    {
      caption: "History",
      buttons: [
        { label: "In Progress Sale", icon: <RibbonImg src="/icons/sales-sale-history.ico" />, action: "inprogress-history" },
        { label: "Sale History", icon: <RibbonImg src="/icons/sales-sale-history.ico" />, action: "sale-history" },
      ],
    },
    {
      caption: "Cash",
      buttons: [{ label: "Cash Register", icon: <RibbonImg src="/icons/sales-cash-register.ico" />, action: "cash-register" }],
    },
    inventoryCategoryGroup,
    {
      caption: "Layout",
      buttons: [
        { label: "Save Layout", icon: <RibbonImg src="/icons/save-layout.ico" /> },
      ],
      checks: ["Restore Layout", "Default Layout"],
      checkIcons: ["/icons/restore-layout.ico", "/icons/default-layout.ico"],
    },
    {
      caption: "Scanner",
      buttons: [{ label: "Disconnected", icon: <RibbonImg src="/icons/scanner-disconnected.ico" /> }],
    },
  ],
  customers: [
    {
      caption: "Customers",
      buttons: [
        { label: "Add", icon: <RibbonImg src="/icons/add-customer.ico" />, action: "customer-add" },
        { label: "Modify", icon: <RibbonImg src="/icons/modify-customer.ico" />, action: "customer-modify" },
        { label: "Delete", icon: <RibbonImg src="/icons/delete-customer.ico" /> },
        { label: "Duplicate Customer", icon: <RibbonImg src="/icons/duplicate-customer.ico" /> },
      ],
    },
    {
      caption: "Customer Accounts",
      buttons: [
        {
          label: "Customer Accounts",
          icon: <RibbonImg src="/icons/customer-accounts.ico" />,
          action: "customer-accounts",
        },
        { label: "Adjust Balance", icon: <RibbonImg src="/icons/adjust-balance.ico" /> },
        { label: "Balance Mismatch", icon: <RibbonImg src="/icons/balance-mismatch.ico" /> },
      ],
    },
    {
      caption: "Search Columns",
      checks: ["(Select All)", "Customer No", "Barcode", "First Name"],
    },
    {
      caption: "Shortcuts",
      buttons: [
        { label: "Lookup", icon: <RibbonImg src="/icons/customer-lookup.ico" />, action: "customer-lookup" },
        { label: "New Sale", icon: <RibbonImg src="/icons/customer-new-sale.ico" />, action: "new-sale" },
        { label: "Sale History", icon: <RibbonImg src="/icons/sale-history.ico" />, action: "customer-history" },
      ],
    },
    {
      caption: "Customers Categories",
      categoryGrid: true,
      checks: ["All Customers", "Default", "Loyal", "Permanent", "Regular"],
    },
    layoutGroup,
    scannerGroup,
  ],
  inventory: [
    {
      caption: "Inventory",
      buttons: [
        { label: "Add", icon: <RibbonImg src="/icons/add-inventory.ico" />, action: "inventory-add" },
        { label: "Delete", icon: <RibbonImg src="/icons/delete-inventory.ico" />, action: "inventory-delete" },
        { label: "Modify", icon: <RibbonImg src="/icons/modify-inventory.ico" />, action: "inventory-modify" },
        { label: "Duplicate", icon: <RibbonImg src="/icons/duplicate-inventory.ico" /> },
      ],
    },
    {
      caption: "Search Columns",
      checks: ["(Select All)", "Inv No", "Barcode", "Product Name"],
    },
    {
      caption: "Inventory Functions",
      buttons: [
        {
          label: "Inventory Functions",
          icon: <RibbonImg src="/icons/inventory-functions.ico" />,
          action: "inventory-functions",
        },
      ],
    },
    {
      caption: "Shortcuts",
      buttons: [
        { label: "New Sale", icon: <RibbonImg src="/icons/inventory-new-sale.ico" />, action: "new-sale" },
        {
          label: "Sale History",
          icon: <RibbonImg src="/icons/inventory-sale-history.ico" />,
          action: "inventory-history",
        },
        { label: "Lookup", icon: <RibbonImg src="/icons/inventory-lookup.ico" /> },
        { label: "Find Customer", icon: <RibbonImg src="/icons/find-customer.ico" /> },
        { label: "Find Supplier", icon: <RibbonImg src="/icons/find-supplier.ico" /> },
        { label: "Order Inventory", icon: <RibbonImg src="/icons/order-inventory.ico" />, action: "order" },
      ],
    },
    inventoryCategoryGroup,
    layoutGroup,
    scannerGroup,
  ],
  supplier: [
    {
      caption: "Supplier",
      buttons: [
        { label: "Add", icon: <RibbonImg src="/icons/add-supplier-ribbon.ico" />, action: "supplier-add" },
        { label: "Modify", icon: <RibbonImg src="/icons/modify-supplier.ico" />, action: "supplier-modify" },
        { label: "Delete", icon: <RibbonImg src="/icons/delete-supplier.ico" /> },
      ],
    },
    {
      caption: "Supplier Account",
      buttons: [
        { label: "Payment", icon: <RibbonImg src="/icons/supplier-payment.ico" />, action: "supplier-payment" },
        { label: "Adjust Balance", icon: <RibbonImg src="/icons/supplier-adjust-balance.ico" /> },
        { label: "Balance Mismatch", icon: <RibbonImg src="/icons/supplier-balance-mismatch.ico" /> },
        { label: "Payment History", icon: <RibbonImg src="/icons/payment-history.ico" />, action: "supplier-history" },
      ],
    },
    {
      caption: "Search Columns",
      checks: ["(Select All)", "Supplier No", "Barcode", "Company Name"],
    },
    {
      caption: "Shortcuts",
      buttons: [
        { label: "New Sale", icon: <RibbonImg src="/icons/supplier-new-sale.ico" />, action: "new-sale" },
        { label: "Add Inventory", icon: <RibbonImg src="/icons/supplier-add-inventory.ico" />, action: "inventory-add" },
        { label: "Order Inventory", icon: <RibbonImg src="/icons/order-inventory.ico" />, action: "order" },
        { label: "Print Order", icon: <RibbonImg src="/icons/supplier-print-order.ico" />, action: "print-order" },
      ],
    },
    layoutGroup,
    scannerGroup,
  ],
  order: [
    {
      caption: "Order Functions",
      buttons: [
        { label: "New Order", icon: <RibbonImg src="/icons/new-order.ico" />, action: "order-new" },
        { label: "Modify", icon: <RibbonImg src="/icons/modify-order.ico" /> },
        { label: "Delete", icon: <RibbonImg src="/icons/delete-order.ico" /> },
        { label: "Received", icon: <RibbonImg src="/icons/receive-order.ico" /> },
        { label: "Return", icon: <RibbonImg src="/icons/return-order.ico" /> },
        { label: "Cancel", icon: <RibbonImg src="/icons/cancel-order.ico" />, action: "order-new" },
        { label: "Payment", icon: <RibbonImg src="/icons/order-payment.ico" /> },
        {
          label: "Auto Order",
          icon: <RibbonImg src="/icons/auto-order.ico" />,
          action: "order-auto-order",
        },
      ],
    },
    {
      caption: "Save Changes",
      buttons: [
        { label: "Save Changes", icon: <RibbonImg src="/icons/save-changes.ico" />, action: "order-save" },
        { label: "Cancel", icon: <RibbonImg src="/icons/cancel-changes.ico" />, action: "order-new" },
      ],
    },
    {
      caption: "Search Columns",
      checks: ["(Select All)", "Order No", "Purchase Order No", "Order Date"],
    },
    {
      caption: "Shortcuts",
      buttons: [
        { label: "New Sale", icon: <RibbonImg src="/icons/order-new-sale.ico" />, action: "new-sale" },
        { label: "Find Customer", icon: <RibbonImg src="/icons/find-customer.ico" />, action: "order-find-customer" },
        { label: "Find Supplier", icon: <RibbonImg src="/icons/find-supplier.ico" />, action: "order-find-supplier" },
        { label: "Add Inventory", icon: <RibbonImg src="/icons/add-inventory.ico" /> },
        { label: "Add Supplier", icon: <RibbonImg src="/icons/add-supplier.ico" /> },
        { label: "Out Of Stock Inventories", icon: <RibbonImg src="/icons/out-of-stock.ico" />, action: "order-out-of-stock" },
        { label: "Print Order", icon: <RibbonImg src="/icons/print-order.ico" />, action: "print-order" },
      ],
    },
    {
      caption: "Layout",
      buttons: [{ label: "Save Layout", icon: <RibbonImg src="/icons/save-layout.ico" /> }],
      checks: ["Restore Layout", "Default Layout"],
      checkIcons: ["/icons/restore-layout.ico", "/icons/default-layout.ico"],
    },
    {
      caption: "Scanner",
      buttons: [{ label: "Disconnected", icon: <RibbonImg src="/icons/scanner-disconnected.ico" /> }],
    },
  ],
  reports: [
    {
      caption: "Sales Reports",
      buttons: [
        { label: "Daily Sales Report", icon: <RibbonImg src="/icons/report-daily-sales.ico" />, report: "Daily Sales Report" },
        { label: "Weekly/Monthly Sales Summary Report", icon: <RibbonImg src="/icons/report-weekly-monthly.ico" />, report: "Weekly/Monthly Sales Summary Report" },
        { label: "Sales Return Report", icon: <RibbonImg src="/icons/report-sales-return.ico" />, report: "Sales Return Report" },
        { label: "Top Selling Item Report", icon: <RibbonImg src="/icons/report-top-selling.ico" />, report: "Top Selling Items Report" },
        { label: "Cash/Credit Card Sales Report", icon: <RibbonImg src="/icons/report-cash-credit.ico" />, report: "Cash/Credit Card Sales Report" },
      ],
    },
    {
      caption: "Inventory Reports",
      buttons: [
        { label: "Inventory Reports", icon: <RibbonImg src="/icons/report-inventory.ico" />, report: "Inventory 40 Barcode Labels Report" },
      ],
    },
    {
      caption: "Order Reports",
      buttons: [
        { label: "Purchase Order Summary Report", icon: <RibbonImg src="/icons/report-po-summary.ico" />, report: "Purchase Order Summary Report" },
      ],
    },
    {
      caption: "Cash Reports",
      buttons: [
        { label: "Daily Cash Report", icon: <RibbonImg src="/icons/report-daily-cash.ico" />, report: "Cash Report" },
        { label: "Customer's Receivables Report", icon: <RibbonImg src="/icons/report-receivables.ico" />, report: "Customer's Receivables Report" },
        { label: "Customer's Sales Detail Report", icon: <RibbonImg src="/icons/report-customer-sales-detail.ico" />, report: "Customer Sales Detail Report" },
      ],
    },
    {
      caption: "Cash Register Report",
      buttons: [
        { label: "Cash Register Report", icon: <RibbonImg src="/icons/report-cash-register.ico" />, report: "Cash Register Report" },
      ],
    },
    {
      caption: "Contractor Reports",
      buttons: [
        { label: "Contractor Accounts Report", icon: <RibbonImg src="/icons/report-contractor-accounts.ico" />, report: "Contractor Account Report" },
        { label: "Contractor Order Status Report", icon: <RibbonImg src="/icons/report-contractor-order-status.ico" />, report: "Contractor Order Status Report" },
      ],
    },
    {
      buttons: [
        { label: "Report Parameters", icon: <RibbonImg src="/icons/report-parameters.ico" />, report: "Sale Detail Report" },
      ],
    },
    layoutGroup,
    scannerGroup,
  ],
  admin: [
    {
      buttons: [
        { label: "Users", icon: <RibbonImg src="/icons/manager.ico" /> },
        { label: "Settings", icon: <IconDashboard /> },
        { label: "Backup", icon: <IconSave /> },
      ],
    },
    layoutGroup,
    scannerGroup,
  ],
};
