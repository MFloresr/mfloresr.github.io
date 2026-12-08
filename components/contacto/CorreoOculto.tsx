"use client";

import { useState } from "react";
import { revelar } from "@/lib/correo";

/** Botón «Mostrar email» que, al pulsarlo, se convierte en el enlace de correo. */
export default function CorreoOculto({ codigo, mostrar, className = "" }: { codigo: string; mostrar: string; className?: string }) {
  const [visible, setVisible] = useState(false);
  const clases = `inline-flex min-h-11 items-center break-all underline-offset-4 ${className}`;
  if (!visible) {
    return (
      <button type="button" onClick={() => setVisible(true)} className={`cursor-pointer underline ${clases}`}>
        {mostrar}
      </button>
    );
  }
  const email = revelar(codigo);
  return (
    <a href={`mailto:${email}`} className={`hover:underline ${clases}`}>
      {email}
    </a>
  );
}
