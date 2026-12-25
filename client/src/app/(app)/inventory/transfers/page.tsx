import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function StockTransfersPage() {
  return (
    <ModulePlaceholder
      title="Stock Transfers"
      description="Move inventory between outlets and stores."
      planned={["Create transfer", "In-transit status", "Receive at destination"]}
    />
  );
}
