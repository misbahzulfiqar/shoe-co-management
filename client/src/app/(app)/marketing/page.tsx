import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function MarketingPage() {
  return (
    <ModulePlaceholder
      title="SMS and Marketing"
      description="Sale SMS, customizable templates, and bulk customer messages."
      planned={[
        "Sale SMS templates",
        "Send SMS after each sale",
        "Bulk marketing SMS",
      ]}
    />
  );
}
