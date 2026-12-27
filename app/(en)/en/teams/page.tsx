import { TeamsView, teamsMetadata } from "@/app/equipos/TeamsView";

export const metadata = teamsMetadata("en");

export default function Page() {
  return <TeamsView lang="en" />;
}
