import { investResultsMetadata } from "@/app/invertir/metadata";
import { ResultsBoard } from "@/app/invertir/results-board";

export const metadata = investResultsMetadata("es");

export default function Page() {
  return <ResultsBoard />;
}
