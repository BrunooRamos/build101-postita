import { redirect } from "next/navigation";
import { SignupFlow } from "@/app/components/SignupFlow";
import { APPLY_OPEN } from "@/app/event";
import { ROUTES } from "@/app/i18n";
import { applyFlowMetadata } from "@/app/views/ApplyView";

export const metadata = applyFlowMetadata("es", "team");

export default function Page() {
  if (!APPLY_OPEN) redirect(ROUTES.apply.es);
  return <SignupFlow mode="team" />;
}
