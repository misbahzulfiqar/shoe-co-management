import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function PurchaseReturnsPage() {
  return (
    <ModulePlaceholder
      title="Purchase Returns"
      description="Return purchased goods to suppliers and adjust stock."
      planned={["Create return", "Link to purchase order", "Supplier ledger update"]}
    />
  );
}
