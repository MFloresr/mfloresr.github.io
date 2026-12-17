import { getLocale, getTranslations } from "next-intl/server";
import RejillaEjemplos from "@/components/proyectos/RejillaEjemplos";
import Boton from "@/components/ui/Boton";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import { listarEjemplos, obtenerProyecto } from "@/lib/contenido/leer";
import { metadatosPagina } from "@/lib/metadatos";

export const generateMetadata = () => metadatosPagina("examples", "/examples");

export default async function PaginaEjemplos() {
  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations("examples");
  const lista = listarEjemplos();
  const urlPresupuestador = obtenerProyecto("presupuestador")?.datos.demo?.url ?? null;
  const nombreSector = (clave: string) => t(`sectors.${clave as "motor"}`);

  const ejemplos = lista.map((e) => ({
    id: e.id,
    nombre: e.nombre,
    sector: e.sector,
    sectorNombre: nombreSector(e.sector),
    tagline: e.tagline[idioma] ?? e.tagline.es ?? "",
    detalle: e.detalle[idioma] ?? e.detalle.es ?? "",
    url: e.url,
    repositorio: e.repositorio,
    renovado: e.renovado === true,
  }));
  const sectores = [...new Set(lista.map((e) => e.sector))].map((clave) => ({ clave, nombre: nombreSector(clave) }));

  return (
    <div className="contenedor flex flex-col py-14 md:py-18">
      <header className="flex flex-col gap-3.5 pb-8">
        <p className="text-left text-[15px] font-semibold text-acento">{t("kicker")}</p>
        <h1 className="max-w-4xl text-[40px] font-bold sm:text-6xl">{t("heading")}</h1>
        <p className="max-w-3xl text-left text-lg text-tenue sm:text-xl">{t("intro")}</p>
        <p className="max-w-3xl text-left text-[15px] text-tenue">{t("note")}</p>
      </header>
      <RejillaEjemplos
        ejemplos={ejemplos}
        sectores={sectores}
        textos={{
          sector: t("sector"),
          all: t("all"),
          count: t.raw("count") as string,
          clear: t("clear"),
          noResults: t("noResults"),
          visit: t("visit"),
          code: t("code"),
          page: t.raw("page") as string,
          newTab: t("newTab"),
          prev: t("prev"),
          next: t("next"),
          pagination: t("pagination"),
          goPage: t.raw("goPage") as string,
        }}
      />

      <aside aria-labelledby="t-cierre" className="mt-14 flex max-w-4xl flex-col gap-4 rounded-2xl bg-chip p-6 sm:p-8">
        <h2 id="t-cierre" className="text-[24px] font-semibold">
          {t("cta.title")}
        </h2>
        <p className="text-left text-[17px] leading-relaxed">{t("cta.text")}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {urlPresupuestador && (
            <Boton href={urlPresupuestador} externo>
              {t("cta.budget")}
            </Boton>
          )}
          <Boton href="/projects" variante="secundario" flecha>
            {t("cta.apps")}
          </Boton>
        </div>
      </aside>
    </div>
  );
}
