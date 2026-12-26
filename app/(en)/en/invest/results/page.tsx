import { investResultsMetadata } from "@/app/invertir/metadata";
import { ResultsBoard } from "@/app/invertir/results-board";

export const metadata = investResultsMetadata("en");

export default function Page() {
  return <ResultsBoard />;
}
