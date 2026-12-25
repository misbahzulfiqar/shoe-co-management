import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function ProductsPage() {
  return (
    <ModulePlaceholder
      title="Products"
      description="Shoe catalog with sizes, colors, barcodes, prices, and pictures."
      planned={[
        "Create and edit products",
        "Size and color variants",
        "Retail price and discount limits",
        "Activate or deactivate products",
        "Import and export inventory",
      ]}
    />
  );
}
