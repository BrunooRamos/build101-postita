import { TeamsView, teamsMetadata } from "@/app/equipos/TeamsView";

export const metadata = teamsMetadata("es");

export default function Page() {
  return <TeamsView lang="es" />;
}
