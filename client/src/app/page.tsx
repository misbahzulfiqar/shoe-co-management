import { DashboardPageView } from "@/components/epos/DashboardPageView";
import { EposShell } from "@/components/epos/EposShell";

export default function Home() {
  return (
    <EposShell>
      <DashboardPageView />
    </EposShell>
  );
}
