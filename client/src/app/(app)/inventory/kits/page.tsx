import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function ProductKitsPage() {
  return (
    <ModulePlaceholder
      title="Product Kits"
      description="Sell multiple products as one inventory item."
      planned={["Create kits", "Kit component stock", "Kit shortage alerts"]}
    />
  );
}
