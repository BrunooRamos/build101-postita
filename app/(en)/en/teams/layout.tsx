import { TeamsShell } from "@/app/equipos/TeamsView";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <TeamsShell lang="en">{children}</TeamsShell>;
}
