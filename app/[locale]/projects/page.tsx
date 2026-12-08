import { getLocale, getTranslations } from "next-intl/server";
import ListaFiltrable from "@/components/proyectos/ListaFiltrable";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import { listarEjemplos, listarProyectos } from "@/lib/contenido/leer";
import { construirDatosInicio } from "@/lib/datosInicio";
import Boton from "@/components/ui/Boton";
import { metadatosPagina } from "@/lib/metadatos";

export const generateMetadata = () => metadatosPagina("projects", "/projects");

/** Etiquetas de cada ficha, de lo principal a lo accesorio. */
const ETIQUETAS: Record<string, string[]> = {
  pasanaku: ["python", "drf", "simplejwt", "vue", "typescript", "pinia", "zod", "pwa", "postgresql", "docker", "github-actions"],
  "mi-jornada": ["python", "django", "drf", "vue", "javascript", "tailwind", "postgresql", "supabase", "gemini", "vercel"],
  sudokus: ["python", "django", "postgresql", "supabase", "alpine", "javascript", "tailwind", "daisyui", "vercel"],
  recetario: ["python", "drf", "vue", "typescript", "vuetify", "pinia", "postgresql", "themealdb", "pytest", "vitest"],
  presupuestador: ["php", "laravel", "apis-rest", "angular", "typescript", "jspdf", "resend", "phpunit", "vitest", "vercel"],
  "agroclima-consultores": ["astro", "svelte", "typescript", "sanity", "supabase", "postgresql", "vercel"],
  nimbo: ["sveltekit", "svelte", "typescript", "bootstrap", "vite", "open-meteo", "vitest", "vercel"],
};
const ORDEN = Object.keys(ETIQUETAS);

export default async function PaginaProyectos() {
  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations();
  const datos = await construirDatosInicio(idioma);
  const proyectos = listarProyectos();

  const filtrables = [...datos.proyectos]
    .sort((x, y) => ORDEN.indexOf(x.slug) - ORDEN.indexOf(y.slug))
    .map((p) => ({
      ...p,
      borrador: proyectos.find((x) => x.slug === p.slug)!.textos[idioma]?.datos.revisado === false,
      tecnologias: ETIQUETAS[p.slug] ?? p.tecnologias,
      caso: Object.fromEntries(
        (["rol", "contexto", "arquitectura", "reto"] as const).map((k) => [k, t(`projects.cases.${p.slug as "pasanaku"}.${k}`)]),
      ) as { rol: string; contexto: string; arquitectura: string; reto: string },
    }));
  const conTecnologia = (id: string) => proyectos.filter((p) => p.datos.tecnologias.includes(id)).map((p) => p.slug);
  const grupos = [
    { id: "python", slugs: conTecnologia("python") },
    { id: "typescript", slugs: conTecnologia("typescript") },
    { id: "php", slugs: conTecnologia("php") },
    // La IA de Recetario es compatible con cualquier proveedor y no figura como tecnología
    { id: "ia", slugs: ["mi-jornada", "recetario"] },
  ].map((g) => ({ ...g, nombre: t(`projects.groups.${g.id as "python" | "typescript" | "php" | "ia"}`) }));
  const ejemplos = listarEjemplos().length;
  const estados = [...new Set(datos.proyectos.map((p) => p.estadoClave))].map((clave) => ({ clave, nombre: t(`projects.status.${clave as "produccion" | "terminado" | "en-desarrollo"}`) }));

  return (
    <div className="contenedor flex flex-col py-14 md:py-18">
      <header className="flex flex-col gap-3.5 pb-8">
        <h1 className="text-[40px] font-bold sm:text-6xl">{t("projects.heading")}</h1>
        <p className="max-w-3xl text-lg text-tenue sm:text-xl">{t("projects.intro")}</p>
      </header>

      <ListaFiltrable
        proyectos={filtrables}
        tecnologias={datos.tecnologias}
        estados={estados}
        grupos={grupos}
        textos={{
          search: t("filters.search"),
          status: t("filters.status"),
          technology: t("filters.technology"),
          all: t("filters.all"),
          allTech: t("filters.allTech"),
          count: t.raw("filters.count") as string,
          clear: t("filters.clear"),
          noResults: t("filters.noResults"),
          code: t("projects.source"),
          demo: t("projects.liveDemo"),
          view: t("projects.caseStudy"),
          quick: t("projects.groups.label"),
          context: t("projects.blocks.context"),
          architecture: t("projects.blocks.architecture"),
          challenge: t("projects.blocks.challenge"),
          pending: t("pending.label"),
          translationPending: t("projects.translationPending"),
          draft: t("projects.draft"),
        }}
      />

      <section aria-labelledby="t-ejemplos" className="mt-8 flex flex-col items-start gap-5 rounded-3xl bg-chip p-7 sm:p-10">
        <h2 id="t-ejemplos" className="text-[26px] font-bold sm:text-3xl">
          {t("projects.lab.title", { n: ejemplos })}
        </h2>
        <p className="max-w-3xl text-lg leading-relaxed">{t("projects.lab.text", { n: ejemplos })}</p>
        <Boton href="/examples" flecha>
          {t("projects.lab.cta", { n: ejemplos })}
        </Boton>
      </section>
    </div>
  );
}
