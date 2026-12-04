import { Chips } from "@/components/ui/Basicos";
import { Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";

export type GrupoEspecializacion = { titulo: string; items: string[] };

/** Sección «Especialización» de la portada: un bloque por área con sus tecnologías principales. */
export default function Especializacion({ titulo, enlace, grupos }: { titulo: string; enlace: string; grupos: GrupoEspecializacion[] }) {
  return (
    <section className="border-t border-linea" aria-labelledby="t-especializacion">
      <div className="contenedor flex flex-col gap-8 py-14 md:py-18">
        <h2 id="t-especializacion" className="text-[26px] font-bold sm:text-3xl lg:text-4xl">
          {titulo}
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {grupos.map((g) => (
            <li key={g.titulo} className="flex flex-col gap-3.5 rounded-2xl border border-linea bg-superficie p-5 sm:p-6">
              <h3 className="text-base font-semibold">{g.titulo}</h3>
              <Chips items={g.items} />
            </li>
          ))}
        </ul>
        <Link href="/technologies" className="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-medium text-acento">
          {enlace}
          <Flecha />
        </Link>
      </div>
    </section>
  );
}
