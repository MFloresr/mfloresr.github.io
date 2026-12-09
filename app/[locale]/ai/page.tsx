import { getLocale, getTranslations } from "next-intl/server";
import Encaje from "@/components/ia/Encaje";
import Pregunta from "@/components/ia/Pregunta";
import { Chips, ListaGuion } from "@/components/ui/Basicos";
import { Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import { listarProyectos, obtenerPerfil } from "@/lib/contenido/leer";
import { metadatosPagina } from "@/lib/metadatos";
import { ocultar } from "@/lib/correo";

export const generateMetadata = () => metadatosPagina("ai", "/ai");

/** Validar con IA: primero las dos herramientas del portfolio y, debajo, cómo se usa la IA en el desarrollo. */
export default async function PaginaIA() {
  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations("devai");
  const ta = await getTranslations("ai");
  const perfil = obtenerPerfil();

  // Título de cada proyecto en el idioma de la página, para los enlaces de las respuestas
  const titulos = Object.fromEntries(listarProyectos().map((p) => [p.slug, (p.textos[idioma] ?? p.textos.es)!.datos.titulo]));
  const h2 = "text-[26px] font-bold sm:text-3xl";

  return (
    <div className="contenedor flex flex-col gap-14 py-14 md:gap-18 md:py-18">
      <header className="flex max-w-3xl flex-col gap-4">
        <p className="text-left text-[15px] font-semibold text-acento">{ta("kicker")}</p>
        <h1 className="text-[34px] leading-tight font-bold sm:text-5xl">{ta("heading")}</h1>
        <p className="text-left text-lg leading-relaxed text-tenue">{ta("intro")}</p>
      </header>

      <section aria-labelledby="t-encaje" className="grid gap-8 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div className="flex flex-col gap-3">
          <h2 id="t-encaje" className={h2}>
            {ta("fit.title")}
          </h2>
          <p className="text-left leading-relaxed text-tenue">{ta("fit.text")}</p>
        </div>
        <Encaje titulos={titulos} codigo={perfil.contacto.email ? ocultar(perfil.contacto.email) : null} />
      </section>

      <section aria-labelledby="t-pregunta" className="grid gap-8 border-t border-linea pt-14 md:pt-18 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div className="flex flex-col gap-3">
          <h2 id="t-pregunta" className={h2}>
            {ta("ask.title")}
          </h2>
          <p className="text-left leading-relaxed text-tenue">{ta("ask.text")}</p>
        </div>
        <Pregunta titulos={titulos} />
      </section>

      <aside className="flex flex-col gap-3 rounded-2xl bg-chip p-5 sm:p-6">
        <p className="text-left text-[15px] leading-relaxed">
          {ta("privacy")}{" "}
          <Link href="/privacy" className="underline underline-offset-4 hover:text-acento">
            {ta("privacyLink")}
          </Link>
        </p>
        <p className="flex flex-wrap items-center gap-x-3 text-[15px]">
          {ta("built")}
          <Link href="/blog/ia-portfolio" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-acento">
            {ta("builtLink")}
            <Flecha />
          </Link>
        </p>
      </aside>

      <section aria-labelledby="t-desarrollo" className="flex flex-col gap-8 border-t border-linea pt-12">
        <div className="flex max-w-3xl flex-col gap-3">
          <h2 id="t-desarrollo" className={h2}>
            {t("title")}
          </h2>
          <p className="text-left text-lg leading-relaxed text-tenue">{t("intro")}</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold">{t("toolsTitle")}</h3>
            <Chips items={t.raw("tools") as string[]} />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold">{t("expTitle")}</h3>
            <ListaGuion items={t.raw("exp") as string[]} className="text-[15px]" />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="flex flex-col gap-3 rounded-2xl border border-linea bg-superficie p-5 sm:p-6">
            <h3 className="text-xl font-semibold">{t("case1Title")}</h3>
            <p className="text-left leading-relaxed text-tenue">{t("case1Text")}</p>
            <Link href="/projects/mi-jornada" className="inline-flex min-h-11 items-center gap-1.5 self-start font-medium text-acento">
              {t("case1Link")}
              <Flecha />
            </Link>
          </article>
          <article className="flex flex-col gap-3 rounded-2xl border border-linea bg-superficie p-5 sm:p-6">
            <h3 className="text-xl font-semibold">{t("case2Title")}</h3>
            <p className="text-left leading-relaxed text-tenue">{t("case2Text")}</p>
          </article>
        </div>
      </section>
    </div>
  );
}
