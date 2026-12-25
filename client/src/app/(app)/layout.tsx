import { EposShell } from "@/components/epos/EposShell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <EposShell>{children}</EposShell>;
}
