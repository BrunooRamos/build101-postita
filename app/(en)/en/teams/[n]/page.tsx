import { TeamView, teamMetadata } from "@/app/equipos/TeamView";
import { TEAMS, slug } from "@/app/equipos/data";

type Props = { params: Promise<{ n: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAMS.map((t) => ({ n: slug(t) }));
}

export async function generateMetadata({ params }: Props) {
  return teamMetadata("en", (await params).n);
}

export default async function Page({ params }: Props) {
  return <TeamView lang="en" n={(await params).n} />;
}
