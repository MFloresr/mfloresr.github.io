"use client";

import { useState } from "react";
import { revelar } from "@/lib/correo";

/** Copia el email al portapapeles; si el navegador no deja, lo muestra para copiarlo a mano. */
export default function CopiarCorreo({ codigo, textos, className }: { codigo: string; textos: { copiar: string; copiado: string }; className: string }) {
  const [estado, setEstado] = useState<"inicial" | "copiado" | "a-mano">("inicial");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(revelar(codigo));
      setEstado("copiado");
      setTimeout(() => setEstado("inicial"), 2500);
    } catch {
      setEstado("a-mano");
    }
  }

  return (
    <button type="button" onClick={copiar} className={`cursor-pointer ${className}`}>
      <span aria-live="polite">{estado === "copiado" ? textos.copiado : estado === "a-mano" ? revelar(codigo) : textos.copiar}</span>
    </button>
  );
}
