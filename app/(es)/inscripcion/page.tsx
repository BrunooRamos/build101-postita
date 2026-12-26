import { ApplyView, applyMetadata } from "@/app/views/ApplyView";

export const metadata = applyMetadata("es");

export default function Page() {
  return <ApplyView lang="es" />;
}
