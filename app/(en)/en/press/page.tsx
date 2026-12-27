import { PressView, pressMetadata } from "@/app/views/PressView";

export const metadata = pressMetadata("en");

export default function Page() {
  return <PressView lang="en" />;
}
