"use client";

import { useEffect, useState } from "react";

export type GrupoBlog = { id: string; nombre: string };
export type ItemBlog = { slug: string; grupo: string; tarjeta: React.ReactNode };

/**
 * Lista de artículos con pestañas por categoría. Las tarjetas llegan ya pintadas desde el servidor;
 * aquí solo se muestran u ocultan. La categoría elegida se guarda en la URL (?categoria=…).
 */
export default function ListaArticulos({ grupos, items, textos }: { grupos: GrupoBlog[]; items: ItemBlog[]; textos: { all: string; label: string; heading: string } }) {
  const [grupo, setGrupo] = useState("");

  useEffect(() => {
    const leido = new URLSearchParams(window.location.search).get("categoria") ?? "";
    // La dirección solo existe en el navegador, así que no puede ser el estado inicial
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (grupos.some((g) => g.id === leido)) setGrupo(leido);
  }, [grupos]);

  function elegir(id: string) {
    setGrupo(id);
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("categoria", id);
    else url.searchParams.delete("categoria");
    window.history.replaceState(null, "", url);
  }

  const cuantos = (id: string) => items.filter((i) => !id || i.grupo === id).length;

  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label={textos.label} className="flex flex-wrap gap-2">
        {[{ id: "", nombre: textos.all }, ...grupos].map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={grupo === g.id}
            onClick={() => elegir(g.id)}
            className="min-h-11 cursor-pointer rounded-full border border-borde-control px-4 text-sm font-semibold transition-colors hover:border-acento hover:bg-acento-suave hover:text-acento aria-pressed:border-acento aria-pressed:bg-acento-suave aria-pressed:text-acento"
          >
            {g.nombre} ({cuantos(g.id)})
          </button>
        ))}
      </div>
      <h2 className="sr-only">{textos.heading}</h2>
      <ul className="grid gap-5 md:grid-cols-2">
        {items.map((i) => (
          <li key={i.slug} hidden={Boolean(grupo) && i.grupo !== grupo}>
            {i.tarjeta}
          </li>
        ))}
      </ul>
    </div>
  );
}
