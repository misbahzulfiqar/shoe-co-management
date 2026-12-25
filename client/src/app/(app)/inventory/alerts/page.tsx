import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function StockAlertsPage() {
  return (
    <ModulePlaceholder
      title="Stock Alerts"
      description="Out-of-stock, low-stock, kit shortage, and expiry alerts."
      planned={[
        "Out-of-stock alerts",
        "Automatic reorder suggestions",
        "Kit stock alerts",
        "Expiry alerts",
      ]}
    />
  );
}
