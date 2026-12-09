import { getLocale, getTranslations } from "next-intl/server";
import ListaArticulos from "@/components/blog/ListaArticulos";
import TarjetaArticulo from "@/components/blog/TarjetaArticulo";
import { Link } from "@/i18n/navigation";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import { listarArticulos, textoArticulo } from "@/lib/contenido/leer";
import { metadatosPagina } from "@/lib/metadatos";

export const generateMetadata = () => metadatosPagina("blog", "/blog");

/** Las pestañas agrupan las categorías de los artículos; las que no tienen artículos no se muestran. */
const GRUPOS = [
  { id: "infra", categorias: ["despliegue", "sistemas"] },
  { id: "backend", categorias: ["desarrollo", "proyectos"] },
  { id: "ia", categorias: ["ia"] },
] as const;

export default async function PaginaBlog() {
  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations("blog");
  const articulos = listarArticulos();

  const items = articulos.map((a) => ({
    slug: a.slug,
    grupo: GRUPOS.find((g) => (g.categorias as readonly string[]).includes(textoArticulo(a, idioma).texto.datos.categoria))?.id ?? "",
    tarjeta: <TarjetaArticulo entrada={a} idioma={idioma} />,
  }));
  const grupos = GRUPOS.filter((g) => items.some((i) => i.grupo === g.id)).map((g) => ({ id: g.id, nombre: t(`groups.${g.id}`) }));

  // Etiquetas con el número de artículos que las usan
  const etiquetas = new Map<string, number>();
  for (const a of articulos) {
    for (const e of textoArticulo(a, idioma).texto.datos.etiquetas) etiquetas.set(e, (etiquetas.get(e) ?? 0) + 1);
  }

  return (
    <div className="contenedor flex flex-col gap-12 py-14 md:py-18">
      <header className="flex max-w-3xl flex-col gap-4">
        <p className="text-left text-[15px] font-semibold text-acento">{t("kicker")}</p>
        <h1 className="text-[34px] leading-tight font-bold sm:text-5xl">{t("heading")}</h1>
        <p className="text-left text-lg leading-relaxed text-tenue">{t("intro")}</p>
      </header>

      {articulos.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-linea p-6 text-tenue">{t("empty")}</p>
      ) : (
        <div className="grid gap-12 lg:grid-cols-[8fr_3fr] lg:gap-14">
          <ListaArticulos grupos={grupos} items={items} textos={{ all: t("all"), label: t("categories"), heading: t("recent") }} />
          <aside aria-labelledby="t-etiquetas" className="flex flex-col gap-4 self-start">
            <h2 id="t-etiquetas" className="font-mono text-[13px] font-normal text-tenue">
              {t("tags")}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {[...etiquetas].map(([etiqueta, n]) => (
                <li key={etiqueta}>
                  <Link href={`/blog/tag/${etiqueta}`} className="inline-flex min-h-11 items-center rounded-md border border-linea bg-chip px-2.5 font-mono text-[13px] text-tenue transition-colors hover:border-transparent hover:bg-acento-suave hover:text-acento">
                    #{etiqueta} <span className="ml-1.5 text-tenue">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}
    </div>
  );
}
