"use client";

import { useExplorar } from "@/components/inicio/Explorar";
import { Link } from "@/i18n/navigation";

export type TecnologiaStack = { id: string; nombre: string; proyectos: { slug: string; titulo: string }[]; contexto: string | null };
export type GrupoStack = { titulo: string; tecnologias: TecnologiaStack[] };

const CHIP =
  "min-h-11 cursor-pointer rounded-full border text-sm transition-colors hover:border-acento hover:bg-acento-suave hover:text-acento aria-pressed:border-acento aria-pressed:bg-acento-suave aria-pressed:font-semibold aria-pressed:text-acento";
const CHIP_PRINCIPAL = `${CHIP} border-acento bg-superficie px-4 font-semibold text-texto aria-pressed:ring-2 aria-pressed:ring-acento`;
const CHIP_SECUNDARIO = `${CHIP} border-linea bg-chip px-3.5 text-tenue`;

/**
 * Stack de la portada: el principal destacado y el resto en filas. Al pulsar una tecnología se ve
 * en qué proyectos se usa. Comparte la selección con la consola (orden «usa <tecnología>»).
 */
export default function StackInicio({
  principal,
  grupos,
  textos,
}: {
  principal: GrupoStack;
  grupos: GrupoStack[];
  textos: { otras: string; pista: string; usan: string; sinProyecto: string };
}) {
  const { filtro, filtrar } = useExplorar();
  const elegida = [principal, ...grupos].flatMap((g) => g.tecnologias).find((t) => t.id === filtro);

  const botones = (lista: TecnologiaStack[], clase: string) => (
    <ul className="flex flex-wrap gap-2">
      {lista.map((t) => (
        <li key={t.id}>
          <button type="button" aria-pressed={filtro === t.id} onClick={() => filtrar(filtro === t.id ? null : t.id)} className={clase}>
            {t.nombre}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3.5 rounded-2xl border-2 border-acento bg-acento-suave p-5 sm:p-6">
        <h3 className="text-lg font-semibold">{principal.titulo}</h3>
        {botones(principal.tecnologias, CHIP_PRINCIPAL)}
      </div>
      <h3 className="mt-3 text-[15px] font-semibold text-tenue">{textos.otras}</h3>
      <dl className="-mt-2 border-y border-linea">
        {grupos.map((g) => (
          <div key={g.titulo} className="grid gap-2.5 border-b border-linea py-4 last:border-b-0 md:grid-cols-[14rem_1fr] md:gap-6">
            <dt className="text-base font-semibold text-tenue md:pt-2.5">{g.titulo}</dt>
            <dd>{botones(g.tecnologias, CHIP_SECUNDARIO)}</dd>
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
