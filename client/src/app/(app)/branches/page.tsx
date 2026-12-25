import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function BranchesPage() {
  return (
    <ModulePlaceholder
      title="Branches"
      description="Multiple outlets, terminals, and remote monitoring over the internet."
      planned={[
        "Create branches and terminals",
        "Remote access without VPN",
        "Daily activity across outlets",
        "POS terminals per branch",
      ]}
    />
  );
}
