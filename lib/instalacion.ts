import { useSyncExternalStore } from "react";

/**
 * Instalación de la web como aplicación. Chrome, Edge y Android avisan con «beforeinstallprompt»: un script
 * mínimo del <head> (lib/scriptInstalacion.ts) guarda el aviso porque llega antes de que React se active.
 * iPhone y iPad no lo tienen: allí se enseñan los pasos de «Añadir a pantalla de inicio».
 */
interface EventoInstalacion extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}
type Ventana = Window & { __instalacion?: EventoInstalacion | null };


export type EstadoInstalacion = "no" | "navegador" | "ios";

function estadoActual(): EstadoInstalacion {
  const w = window as Ventana;
  const instalada = matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
  if (instalada) return "no";
  if (w.__instalacion) return "navegador";
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return ios ? "ios" : "no";
}

function suscribir(avisar: () => void) {
  window.addEventListener("instalacion-cambio", avisar);
  return () => window.removeEventListener("instalacion-cambio", avisar);
}

/** Qué se puede ofrecer: nada, el cuadro del navegador o los pasos para iPhone. */
export function useEstadoInstalacion(): EstadoInstalacion {
  return useSyncExternalStore(suscribir, estadoActual, () => "no" as EstadoInstalacion);
}

/** Lanza el cuadro de instalación del navegador (solo si hay uno guardado). */
export async function lanzarInstalacion(): Promise<void> {
  const w = window as Ventana;
  const e = w.__instalacion;
  if (!e) return;
  w.__instalacion = null; // el aviso solo se puede usar una vez
  window.dispatchEvent(new Event("instalacion-cambio"));
  await e.prompt();
  await e.userChoice;
}
