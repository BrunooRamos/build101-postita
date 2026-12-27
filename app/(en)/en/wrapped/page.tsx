import type { WrappedMetrics } from "@/lib/wrapped-types";
import metrics from "@/wrapped/metrics.json";
import { Wrapped } from "@/app/wrapped/Wrapped";
import { wrappedMetadata } from "@/app/wrapped/metadata";

export const metadata = wrappedMetadata("en");

// Los números están cerrados: se leen de wrapped/metrics.json al compilar, sin
// fetch ni store. Para cambiarlos: `npm run metrics`, commit y deploy.
export default function Page() {
  return <Wrapped m={metrics as WrappedMetrics} />;
}
