import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function CategoriesPage() {
  return (
    <ModulePlaceholder
      title="Categories"
      description="Organize products by category, type, and brand."
      planned={["Categories", "Product types", "Brands"]}
    />
  );
}
