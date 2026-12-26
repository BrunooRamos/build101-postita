import { InvestmentShell } from "@/app/invertir/ui";
import "@/app/invertir/investing.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <InvestmentShell>{children}</InvestmentShell>;
}
