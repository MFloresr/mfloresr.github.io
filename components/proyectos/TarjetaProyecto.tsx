import { getTranslations } from "next-intl/server";
import Pendiente from "@/components/Pendiente";
import { Captura, Chips } from "@/components/ui/Basicos";
import { Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import { capturasEnIdioma, nombreTecnologia } from "@/lib/contenido/idioma";
import type { Proyecto } from "@/lib/contenido/leer";
import { obtenerTecnologias } from "@/lib/contenido/leer";

/** Tarjeta de proyecto en rejilla (portada y artículos del blog). */
export default async function TarjetaProyecto({ proyecto, idioma }: { proyecto: Proyecto; idioma: IdiomaContenido }) {
  const t = await getTranslations("projects");
  const { slug, datos, textos } = proyecto;
  const texto = textos[idioma]?.datos;
  const nombres = new Map(obtenerTecnologias().map((tec) => [tec.id, nombreTecnologia(tec, idioma)]));
  const href = `/projects/${slug}`;
  const titulo = texto?.titulo ?? textos.es!.datos.titulo;

  return (
    <article className="flex h-full flex-col gap-3.5 rounded-2xl border border-linea bg-superficie p-4">
      <Captura slug={slug} captura={capturasEnIdioma(datos, idioma)[0]} className="h-44" sizes="(min-width: 768px) 33vw, 100vw" />
      <h3 className="text-[21px] font-semibold tracking-tight">
        <Link href={href} className="hover:text-acento">
          {titulo}
        </Link>
      </h3>
      {texto ? (
        <p className="line-clamp-3 text-[15px] leading-relaxed text-tenue">{texto.resultado ?? texto.resumen}</p>
      ) : (
        <Pendiente>{t("translationPending")}</Pendiente>
      )}
      <Chips items={datos.tecnologias.map((id) => nombres.get(id)!)} max={3} pequenas />
      <Link href={href} className="mt-auto inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-acento">
        {t("viewProject")}
        <span className="sr-only">: {titulo}</span>
        <Flecha />
      </Link>
    </article>
  );
}
