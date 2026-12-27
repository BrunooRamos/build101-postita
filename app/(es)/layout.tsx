import { RootDocument, rootMetadata, rootViewport } from "@/app/root";

export const metadata = rootMetadata("es");
export const viewport = rootViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="es">{children}</RootDocument>;
}
