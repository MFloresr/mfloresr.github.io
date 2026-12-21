"use client";

import { useSyncExternalStore } from "react";
import { revelar } from "@/lib/correo";

/**
 * Botón que abre WhatsApp con un mensaje de saludo. El número no está en claro en el HTML:
 * viaja codificado (como el correo) y se descodifica en el navegador al cargar la página.
 * Hasta entonces el enlace no tiene destino, así que los robots que no ejecutan JavaScript no lo ven.
 */
export default function WhatsApp({
  codigo,
  mensaje,
  textos,
  className = "",
}: {
  codigo: string;
  mensaje: string;
  textos: { boton: string; nuevaPestana: string };
  className?: string;
}) {
  // En el servidor no hay destino (undefined); al hidratar en el navegador se descodifica el número.
  // El resultado es un texto, así que su valor es estable entre renderizados.
  const href = useSyncExternalStore(
    () => () => {},
    () => `https://wa.me/${revelar(codigo).replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`,
    () => undefined,
  );

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="mr-2 shrink-0">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.04-1.32A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.27 15l-.3-.18-2.99.78.8-2.91-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3.2 3.7c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.07 3.3 5.1 4.5 2.5 1 3.02.8 3.56.75.55-.05 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35s-1.77-.87-2.04-.97c-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.2-.24-.58-.49-.5-.67-.51h-.57z" />
      </svg>
      <span>{textos.boton}</span>
      <span className="sr-only"> {textos.nuevaPestana}</span>
    </a>
  );
}
