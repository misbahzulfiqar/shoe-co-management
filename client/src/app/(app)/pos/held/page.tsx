import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function HeldSalesPage() {
  return (
    <ModulePlaceholder
      title="Held Sales"
      description="Parked POS transactions that can be recalled and completed later."
      planned={["List held tickets", "Recall to POS", "Discard held sale"]}
    />
  );
}
