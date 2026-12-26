import { NotFoundView, notFoundMetadata } from "@/app/views/NotFoundView";

export const metadata = notFoundMetadata("es");

export default function NotFound() {
  return <NotFoundView lang="es" />;
}
