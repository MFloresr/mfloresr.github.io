import TarjetaProyecto from "@/components/proyectos/TarjetaProyecto";
import { Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import type { Proyecto } from "@/lib/contenido/leer";

export type Cifra = { valor: string; texto: string };

/** Sección «Proyectos en producción» de la portada: cifras comprobables y una tarjeta por proyecto. */
export default function ProduccionInicio({
  titulo,
  mensaje,
  cifras,
  proyectos,
  idioma,
  enlace,
}: {
  titulo: string;
  mensaje: string;
  cifras: Cifra[];
  proyectos: Proyecto[];
  idioma: IdiomaContenido;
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
        <ul className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-linea py-5 lg:grid-cols-4">
          {cifras.map((c) => (
            <li key={c.texto} className="flex flex-col gap-0.5">
              <strong className="font-display text-2xl font-bold sm:text-3xl">{c.valor}</strong>
              <span className="text-sm text-tenue">{c.texto}</span>
            </li>
          ))}
        </ul>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {proyectos.map((p) => (
            <li key={p.slug}>
              <TarjetaProyecto proyecto={p} idioma={idioma} />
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
