import { Suspense } from "react";
import { DashboardView } from "./DashboardView";
import { fetchTopSellingItems } from "@/lib/epos/topSelling";

async function DashboardWithSales() {
  const topItems = await fetchTopSellingItems();
  return <DashboardView topItems={topItems} />;
}

export function DashboardPageView() {
  return (
    <Suspense fallback={<DashboardView />}>
      <DashboardWithSales />
    </Suspense>
  );
}
