import { RequireRole } from "@/components/RequireRole";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RequireRole rol="profesor">{children}</RequireRole>;
}
