import { ApplyView, applyMetadata } from "@/app/views/ApplyView";

export const metadata = applyMetadata("en");

export default function Page() {
  return <ApplyView lang="en" />;
}
