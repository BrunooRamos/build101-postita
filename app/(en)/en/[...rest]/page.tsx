import { notFound } from "next/navigation";

// Con dos layouts raíz no hay un 404 global: lo que no existe cae acá y
// muestra el not-found.tsx de su idioma.
export default function Page() {
  notFound();
}
