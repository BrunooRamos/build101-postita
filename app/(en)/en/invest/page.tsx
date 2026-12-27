import { investMetadata } from "@/app/invertir/metadata";
import { PortfolioGame } from "@/app/invertir/portfolio-game";

export const metadata = investMetadata("en");

export default function Page() {
  return <PortfolioGame />;
}
