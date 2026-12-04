import { getLocale, getTranslations } from "next-intl/server";
import Encaje from "@/components/ia/Encaje";
import Pregunta from "@/components/ia/Pregunta";
import { Chips, Etiqueta, ListaGuion } from "@/components/ui/Basicos";
import { Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import { listarProyectos, obtenerPerfil } from "@/lib/contenido/leer";
import { metadatosPagina } from "@/lib/metadatos";

export const generateMetadata = () => metadatosPagina("ai", "/ai");

/** Una sola página de IA: cómo se usa en el desarrollo y las dos funciones de IA del portfolio. */
export default async function PaginaIA() {
  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations("devai");
  const ta = await getTranslations("ai");
  const perfil = obtenerPerfil();

  // Título de cada proyecto en el idioma de la página, para los enlaces de las respuestas
  const titulos = Object.fromEntries(listarProyectos().map((p) => [p.slug, (p.textos[idioma] ?? p.textos.es)!.datos.titulo]));

  return (
    <div className="contenedor flex flex-col gap-14 py-14 md:gap-18 md:py-18">
      <header className="flex max-w-3xl flex-col gap-5">
        <h1 className="text-[44px] font-semibold tracking-[-0.03em] sm:text-6xl">{t("title")}</h1>
        <p className="text-lg leading-relaxed text-tenue sm:text-xl">{t("intro")}</p>
      </header>

      <section aria-labelledby="t-herramientas" className="grid gap-6 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <h2 id="t-herramientas" className="text-[28px] font-semibold tracking-tight sm:text-4xl">
          {t("toolsTitle")}
        </h2>
        <Chips items={t.raw("tools") as string[]} />
      </section>

      <section aria-labelledby="t-experiencia-ia" className="grid gap-6 border-t border-linea pt-12 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <h2 id="t-experiencia-ia" className="text-[28px] font-semibold tracking-tight sm:text-4xl">
          {t("expTitle")}
        </h2>
        <ListaGuion items={t.raw("exp") as string[]} className="text-[17px]" />
      </section>

      <section aria-labelledby="t-casos" className="flex flex-col gap-6 border-t border-linea pt-12">
        <h2 id="t-casos" className="text-[28px] font-semibold tracking-tight sm:text-4xl">
          {t("casesTitle")}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="flex flex-col gap-3 rounded-2xl border border-linea bg-superficie p-5 sm:p-6">
            <h3 className="text-xl font-semibold">{t("case1Title")}</h3>
            <p className="leading-relaxed text-tenue">{t("case1Text")}</p>
            <Link href="/projects/mi-jornada" className="inline-flex min-h-11 items-center gap-1.5 self-start font-medium text-acento">
              {t("case1Link")}
              <Flecha />
            </Link>
          </article>
          <article className="flex flex-col gap-3 rounded-2xl border border-linea bg-superficie p-5 sm:p-6">
            <h3 className="text-xl font-semibold">{t("case2Title")}</h3>
            <p className="leading-relaxed text-tenue">{t("case2Text")}</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="t-asistente" className="flex flex-col gap-3 border-t border-linea pt-12">
        <h2 id="t-asistente" className="text-[28px] font-semibold tracking-tight sm:text-4xl">
          {t("assistantTitle")}
        </h2>
        <p className="max-w-3xl text-lg leading-relaxed text-tenue">{ta("intro")}</p>
        <p className="max-w-3xl text-sm leading-relaxed text-tenue">
          {ta("privacy")}{" "}
          <Link href="/privacy" className="underline underline-offset-4 hover:text-texto">
            {ta("privacyLink")}
          </Link>
        </p>
      </section>

      <section aria-labelledby="t-encaje" className="grid gap-8 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div className="flex flex-col gap-3">
          <Etiqueta>{ta("fit.section")}</Etiqueta>
          <h2 id="t-encaje" className="text-[28px] font-semibold tracking-tight sm:text-4xl">
            {ta("fit.title")}
          </h2>
          <p className="leading-relaxed text-tenue">{ta("fit.text")}</p>
        </div>
        <Encaje titulos={titulos} email={perfil.contacto.email} />
      </section>

      <section aria-labelledby="t-pregunta" className="grid gap-8 border-t border-linea pt-14 md:pt-18 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div className="flex flex-col gap-3">
          <Etiqueta>{ta("ask.section")}</Etiqueta>
          <h2 id="t-pregunta" className="text-[28px] font-semibold tracking-tight sm:text-4xl">
            {ta("ask.title")}
          </h2>
          <p className="leading-relaxed text-tenue">{ta("ask.text")}</p>
        </div>
        <Pregunta titulos={titulos} />
      </section>
    </div>
  );
}
