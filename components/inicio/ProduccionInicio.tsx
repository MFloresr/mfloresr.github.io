import { Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";

export type ProyectoProduccion = { slug: string; titulo: string };

/** Sección «Proyectos en producción» de la portada: los proyectos publicados, cada uno con su ficha. */
export default function ProduccionInicio({
  titulo,
  mensaje,
  proyectos,
  enlace,
}: {
  titulo: string;
  mensaje: string;
  proyectos: ProyectoProduccion[];
  enlace: string;
}) {
  return (
    <section id="produccion" className="border-t border-linea" aria-labelledby="t-produccion">
      <div className="contenedor flex flex-col gap-8 py-14 md:py-18">
        <div className="flex flex-col gap-2.5">
          <h2 id="t-produccion" className="text-[26px] font-bold sm:text-3xl lg:text-4xl">
            {titulo}
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-tenue">{mensaje}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {proyectos.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="flex min-h-14 items-center gap-3 rounded-2xl border border-linea bg-superficie px-5 py-3.5 font-semibold transition-colors hover:border-cable"
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 text-exito">
                  <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.6" />
                  <path d="m6 10.3 2.6 2.6L14 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {p.titulo}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-medium text-acento">
          {enlace}
          <Flecha />
        </Link>
      </div>
    </section>
  );
}
