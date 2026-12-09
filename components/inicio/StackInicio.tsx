"use client";

import { useExplorar } from "@/components/inicio/Explorar";
import { Link } from "@/i18n/navigation";

export type TecnologiaStack = { id: string; nombre: string; proyectos: { slug: string; titulo: string }[]; contexto: string | null };
export type GrupoStack = { titulo: string; tecnologias: TecnologiaStack[] };

/**
 * Stack de la portada en cuatro filas: al pulsar una tecnología se ve en qué proyectos se usa.
 * Comparte la selección con la consola (orden «usa <tecnología>»).
 */
export default function StackInicio({ grupos, textos }: { grupos: GrupoStack[]; textos: { pista: string; usan: string; sinProyecto: string } }) {
  const { filtro, filtrar } = useExplorar();
  const elegida = grupos.flatMap((g) => g.tecnologias).find((t) => t.id === filtro);

  return (
    <div className="flex flex-col gap-5">
      <dl className="border-y border-linea">
        {grupos.map((g) => (
          <div key={g.titulo} className="grid gap-2.5 border-b border-linea py-4 last:border-b-0 md:grid-cols-[14rem_1fr] md:gap-6">
            <dt className="text-base font-semibold md:pt-2.5">{g.titulo}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {g.tecnologias.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      aria-pressed={filtro === t.id}
                      onClick={() => filtrar(filtro === t.id ? null : t.id)}
                      className="min-h-11 cursor-pointer rounded-full border border-linea bg-chip px-3.5 text-sm text-tenue transition-colors hover:border-acento hover:bg-acento-suave hover:text-acento aria-pressed:border-acento aria-pressed:bg-acento-suave aria-pressed:font-semibold aria-pressed:text-acento"
                    >
                      {t.nombre}
                    </button>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <div aria-live="polite" className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 text-[15px]">
        {!elegida && <span className="text-tenue">{textos.pista}</span>}
        {elegida && elegida.proyectos.length === 0 && <span className="text-tenue">{elegida.contexto ?? textos.sinProyecto}</span>}
        {elegida && elegida.proyectos.length > 0 && (
          <>
            <span className="text-tenue">{textos.usan.replace("{tecnologia}", elegida.nombre)}</span>
            {elegida.proyectos.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="inline-flex min-h-11 items-center font-medium text-acento underline underline-offset-4">
                {p.titulo}
              </Link>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
