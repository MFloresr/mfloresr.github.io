/*
 * Tema claro u oscuro. Si la persona elige uno, se guarda en localStorage y manda.
 * Si no, es automático: oscuro cuando el sistema lo pide o entre las 20:00 y las 07:00
 * (hora del dispositivo); claro el resto del tiempo.
 * El navegador no distingue un «claro» elegido en el sistema del valor por defecto,
 * por eso el sistema solo puede adelantar el modo oscuro.
 */
export type Tema = "light" | "dark";

const CLAVE = "tema";
const SISTEMA_OSCURO = "(prefers-color-scheme: dark)";
const EMPIEZA_OSCURO = 20;
const EMPIEZA_CLARO = 7;

/** Color de la barra del navegador en cada tema. */
export const COLOR_BARRA: Record<Tema, string> = { light: "#f8fafc", dark: "#0b0f17" };

/** Va en el <head>: aplica el tema antes de pintar, para evitar parpadeos. */
export const SCRIPT_TEMA = `try{var t=null;try{t=localStorage.getItem("${CLAVE}")}catch(e){}if(t!=="light"&&t!=="dark"){var h=new Date().getHours();t=matchMedia("${SISTEMA_OSCURO}").matches||h>=${EMPIEZA_OSCURO}||h<${EMPIEZA_CLARO}?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

export const consultaSistema = () => window.matchMedia(SISTEMA_OSCURO);

// Solo se usa si el navegador no deja guardar: la elección dura lo que dure la visita
let sinGuardar: Tema | null = null;

function temaElegido(): Tema | null {
  try {
    const t = localStorage.getItem(CLAVE);
    return t === "light" || t === "dark" ? t : sinGuardar;
  } catch {
    return sinGuardar;
  }
}

function temaAutomatico(): Tema {
  const hora = new Date().getHours();
  return consultaSistema().matches || hora >= EMPIEZA_OSCURO || hora < EMPIEZA_CLARO ? "dark" : "light";
}

export function aplicarTema() {
  const tema = temaElegido() ?? temaAutomatico();
  document.documentElement.dataset.theme = tema;
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", COLOR_BARRA[tema]));
}

/** Guarda la elección manual; con null se vuelve al modo automático. */
export function elegirTema(tema: Tema | null) {
  sinGuardar = null;
  try {
    if (tema) localStorage.setItem(CLAVE, tema);
    else localStorage.removeItem(CLAVE);
  } catch {
    sinGuardar = tema;
  }
  aplicarTema();
}
