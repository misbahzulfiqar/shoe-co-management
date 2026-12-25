export type NavItem = {
  href: string;
  label: string;
  group: string;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", group: "Overview" },
  { href: "/pos", label: "Point of Sale", group: "Sales" },
  { href: "/pos/held", label: "Held Sales", group: "Sales" },
  { href: "/sales", label: "Sales History", group: "Sales" },
  { href: "/products", label: "Products", group: "Catalog" },
  { href: "/categories", label: "Categories", group: "Catalog" },
  { href: "/inventory", label: "Inventory", group: "Catalog" },
  { href: "/inventory/alerts", label: "Stock Alerts", group: "Catalog" },
  { href: "/inventory/kits", label: "Product Kits", group: "Catalog" },
  { href: "/inventory/damaged", label: "Damaged Stock", group: "Catalog" },
  { href: "/inventory/transfers", label: "Stock Transfers", group: "Catalog" },
  { href: "/purchases", label: "Purchase Orders", group: "Purchasing" },
  { href: "/purchases/returns", label: "Purchase Returns", group: "Purchasing" },
  { href: "/suppliers", label: "Suppliers", group: "Purchasing" },
  { href: "/customers", label: "Customers", group: "People" },
  { href: "/staff", label: "Staff & Users", group: "People" },
  { href: "/cash", label: "Cash Register", group: "Operations" },
  { href: "/branches", label: "Branches", group: "Operations" },
  { href: "/marketing", label: "SMS Marketing", group: "Operations" },
  { href: "/reports", label: "Reports", group: "Insights" },
  { href: "/settings", label: "Settings", group: "Insights" },
];

export const NAV_GROUPS = [
  "Overview",
  "Sales",
  "Catalog",
  "Purchasing",
  "People",
  "Operations",
  "Insights",
] as const;
