import { FlowNav } from "@/app/components/SiteChrome";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FlowNav lang="en" />
      <main className="flow-page">{children}</main>
    </>
  );
}
