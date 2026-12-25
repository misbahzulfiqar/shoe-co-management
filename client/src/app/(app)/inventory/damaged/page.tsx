import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function DamagedStockPage() {
  return (
    <ModulePlaceholder
      title="Damaged Stock"
      description="Record and track damaged inventory separately from sellable stock."
      planned={["Mark items damaged", "Reason and quantity", "Damaged stock history"]}
    />
  );
}
