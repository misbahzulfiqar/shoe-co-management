import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function StaffPage() {
  return (
    <ModulePlaceholder
      title="Staff and Users"
      description="Administrators, cashiers, permissions, commissions, and category access."
      planned={[
        "User types and permissions",
        "Sales commission rates",
        "Per-user discount limits",
        "Restrict product categories",
      ]}
    />
  );
}
