import { TeamView, teamMetadata } from "@/app/equipos/TeamView";
import { TEAMS, slug } from "@/app/equipos/data";

type Props = { params: Promise<{ n: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAMS.map((t) => ({ n: slug(t) }));
}

export async function generateMetadata({ params }: Props) {
  return teamMetadata("es", (await params).n);
}

export default async function Page({ params }: Props) {
  return <TeamView lang="es" n={(await params).n} />;
}
