"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { lanzarInstalacion, useEstadoInstalacion } from "@/lib/instalacion";

/** Botón «Instalar como app»: siempre a la vista salvo con la web ya instalada. Sin aviso del navegador, enseña los pasos del dispositivo. */
export default function BotonInstalar() {
  const t = useTranslations("install");
  const estado = useEstadoInstalacion();
  const dialogo = useRef<HTMLDialogElement>(null);

  // Registra el service worker (solo en la versión publicada)
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
    }
  }, []);

  if (estado === "no") return null;
  // Qué pasos enseñar: iPhone, Android u ordenador
  const paso = estado === "ios" ? "ios" : estado === "android" ? "android" : "other";

  return (
    <>
      <button
        type="button"
        onClick={() => (estado === "navegador" ? void lanzarInstalacion() : dialogo.current?.showModal())}
        aria-label={t("button")}
        title={t("button")}
        className="flex size-11 items-center justify-center rounded-lg hover:bg-cable-relleno/15"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14" />
        </svg>
      </button>
      <dialog ref={dialogo} aria-labelledby="t-instalar-ios" className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-2xl border border-cable/40 bg-superficie p-6 text-texto backdrop:bg-black/60">
        <h2 id="t-instalar-ios" className="font-display text-lg font-bold">{t("title")}</h2>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5">
          <li>{t(`${paso}1`)}</li>
          <li>{t(`${paso}2`)}</li>
          {paso !== "other" && <li>{t(`${paso}3`)}</li>}
        </ol>
        <p className="mt-3 text-sm opacity-80">{t("iosNote")}</p>
        <form method="dialog" className="mt-4">
          <button className="min-h-11 w-full rounded-lg bg-cable-relleno px-4 font-semibold text-sobre-cable">{t("close")}</button>
        </form>
      </dialog>
    </>
  );
}
