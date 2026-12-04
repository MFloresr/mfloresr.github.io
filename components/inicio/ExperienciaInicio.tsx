import { ListaGuion } from "@/components/ui/Basicos";
import { Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";

/** Sección «Experiencia profesional» de la portada: el puesto actual y un enlace al recorrido completo. */
export default function ExperienciaInicio({
  titulo,
  puesto,
  empresa,
  fechas,
  tareas,
  enlace,
}: {
  titulo: string;
  puesto: string;
  empresa: string;
  fechas: string;
  tareas: string[];
  enlace: string;
}) {
  return (
    <section className="border-t border-linea" aria-labelledby="t-experiencia">
      <div className="contenedor grid gap-8 py-14 md:py-18 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <h2 id="t-experiencia" className="text-[26px] font-bold sm:text-3xl lg:text-4xl">
          {titulo}
        </h2>
        <div className="flex flex-col gap-4 rounded-2xl border border-linea bg-superficie p-5 sm:p-6">
          <div className="flex flex-col gap-1">
            <p className="font-mono text-[13px] text-tenue">{fechas}</p>
            <h3 className="text-lg font-semibold">
              {puesto} <span className="font-normal text-tenue">· {empresa}</span>
            </h3>
          </div>
          <ListaGuion items={tareas} className="text-[15px]" />
          <Link href="/about" className="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-medium text-acento">
            {enlace}
            <Flecha />
          </Link>
        </div>
      </div>
    </section>
  );
}
