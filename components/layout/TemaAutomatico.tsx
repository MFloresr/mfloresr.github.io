"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { aplicarTema, consultaSistema } from "@/lib/tema";

/** Mantiene el tema al día con la página abierta: cambio de hora, del sistema o desde otra pestaña. */
export default function TemaAutomatico() {
  const ruta = usePathname();

  useEffect(() => {
    aplicarTema();
    const sistema = consultaSistema();
    const reloj = setInterval(aplicarTema, 60_000);
    sistema.addEventListener("change", aplicarTema);
    document.addEventListener("visibilitychange", aplicarTema);
    window.addEventListener("storage", aplicarTema);
    return () => {
      clearInterval(reloj);
      sistema.removeEventListener("change", aplicarTema);
      document.removeEventListener("visibilitychange", aplicarTema);
      window.removeEventListener("storage", aplicarTema);
    };
  }, [ruta]);

  return null;
}
