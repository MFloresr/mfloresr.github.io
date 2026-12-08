"use client";

import { usePathname } from "@/i18n/navigation";

/** No pinta su contenido en las páginas que ya terminan con su propio cierre. */
export default function FueraDeCierrePropio({ children }: { children: React.ReactNode }) {
  return ["/", "/about"].includes(usePathname()) ? null : children;
}
