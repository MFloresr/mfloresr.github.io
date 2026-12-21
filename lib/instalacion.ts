import { useSyncExternalStore } from "react";

/**
 * Instalación de la web como aplicación. Chrome, Edge y Android avisan con «beforeinstallprompt»: un script
 * mínimo del <head> (lib/scriptInstalacion.ts) guarda el aviso porque llega antes de que React se active.
 * Si el navegador no avisa (iPhone, iPad, Chrome a veces, o dentro de otra app) el botón sigue a la vista y enseña los pasos
 * según el dispositivo.
 */
interface EventoInstalacion extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}
type Ventana = Window & { __instalacion?: EventoInstalacion | null };


export type EstadoInstalacion = "no" | "navegador" | "ios" | "android" | "otro";

function estadoActual(): EstadoInstalacion {
  const w = window as Ventana;
  const instalada = matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
  if (instalada) return "no";
  if (w.__instalacion) return "navegador";
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ios) return "ios";
  return /android/i.test(navigator.userAgent) ? "android" : "otro";
}

function suscribir(avisar: () => void) {
  window.addEventListener("instalacion-cambio", avisar);
  return () => window.removeEventListener("instalacion-cambio", avisar);
}

/** Qué se puede ofrecer: nada (ya instalada), el cuadro del navegador o los pasos según el dispositivo. */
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
