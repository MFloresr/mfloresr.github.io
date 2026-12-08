"use client";

import { usePathname } from "@/i18n/navigation";

/** No pinta su contenido en la portada, que ya lo incluye en su propio cierre. */
export default function FueraDeInicio({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : children;
}
