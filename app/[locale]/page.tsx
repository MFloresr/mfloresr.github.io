import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import DatosEstructurados from "@/components/DatosEstructurados";
import EnlaceCV from "@/components/EnlaceCV";
import Entrada from "@/components/inicio/Entrada";
import Especializacion from "@/components/inicio/Especializacion";
import ExperienciaInicio from "@/components/inicio/ExperienciaInicio";
import FondoRed from "@/components/inicio/FondoRed";
import ProduccionInicio from "@/components/inicio/ProduccionInicio";
import Boton from "@/components/ui/Boton";
import { Externo, Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";
import { type IdiomaContenido } from "@/lib/contenido/esquemas";
import { enIdioma } from "@/lib/contenido/idioma";
import { listarProyectos, obtenerPerfil } from "@/lib/contenido/leer";
import { metadatosPagina } from "@/lib/metadatos";

export const generateMetadata = () => metadatosPagina("home", "");

export default async function Inicio() {
  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations("home");
  const ta = await getTranslations("ai.fit");
  const perfil = obtenerPerfil();
  const ciudad = perfil.ubicacion.split(",")[0];
  const { github } = perfil.contacto;
  const actual = perfil.experiencia[0];
  const seccion = "border-t border-linea";

  const enProduccion = listarProyectos().filter((p) => p.datos.estado === "produccion");
  const pruebas = enProduccion.reduce((suma, p) => suma + (p.datos.pruebas ?? 0), 0);
  const cifras = [
    { valor: String(enProduccion.length), texto: t("metricApps") },
    { valor: `+${Math.floor(pruebas / 100) * 100}`, texto: t("metricTests") },
    { valor: "424", texto: t("metricSudokus") },
    { valor: "100", texto: t("metricLighthouse") },
  ];

  return (
    <>
      <DatosEstructurados idioma={idioma} />

      {/* Entrada: rol, título con el cable y accesos */}
      <section className="relative isolate overflow-hidden">
        <FondoRed />
        <div className="contenedor flex min-h-[calc(100svh-5rem)] flex-col justify-center gap-8 py-14 md:gap-10 md:py-20">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-linea bg-superficie/70 px-3.5 py-1.5 text-[13px] text-tenue backdrop-blur">
              <span aria-hidden="true" className="size-2 rounded-full bg-exito" />
              {perfil.nombre} · {t("status", { ciudad })}
            </span>
            <p className="max-w-3xl text-left text-2xl leading-snug font-semibold text-texto sm:text-3xl lg:text-4xl">{t("subtitle")}</p>
          </div>
          <div className="max-w-4xl">
            <Entrada linea1={t("heroLine1")} linea2={t("heroLine2")} />
          </div>
          <div className="flex max-w-3xl flex-col gap-6">
            <p className="text-lg leading-relaxed text-tenue sm:text-xl">{t("subtitleDetail")}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Boton href="/projects" flecha>
                {t("ctaProjects")}
              </Boton>
              <Boton href="/contact" variante="secundario">
                {t("ctaContact")}
              </Boton>
              <div className="flex flex-wrap items-center gap-4 sm:ml-2">
                {github && (
                  <a href={github} target="_blank" rel="me noopener" className="inline-flex min-h-11 items-center gap-1 text-[15px] font-medium hover:text-acento">
                    GitHub
                    <Externo />
                  </a>
                )}
                <EnlaceCV />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProduccionInicio titulo={t("prodTitle")} mensaje={t("prodText")} cifras={cifras} proyectos={enProduccion} idioma={idioma} enlace={t("allProjects")} />

      {/* Especialización */}
      <Especializacion
        titulo={t("specTitle")}
        enlace={t("techLink")}
        grupos={[
          { titulo: t("specBackend"), items: ["Python", "Django", "Django REST Framework", t("specApis")] },
          { titulo: t("specFrontend"), items: ["JavaScript", "TypeScript", t("specVue"), "Astro", "Svelte"] },
          { titulo: t("specData"), items: ["PostgreSQL", "SQLite", "Supabase"] },
          { titulo: t("specInfra"), items: ["Linux", t("specWinServer"), t("specNetworks"), t("specAD")] },
          { titulo: t("specAI"), items: ["Claude Code", "Gemini", "GitHub Copilot", t("specLlm")] },
        ]}
      />

      {/* Experiencia profesional */}
      {actual && (
        <ExperienciaInicio
          titulo={t("expTitle")}
          puesto={enIdioma(actual.puesto, idioma) ?? ""}
          empresa={actual.empresa}
          fechas={enIdioma(actual.fechas, idioma) ?? ""}
          tareas={enIdioma(actual.tareas, idioma) ?? []}
          enlace={t("expLink")}
        />
      )}

      {/* ¿Encajo en tu oferta? */}
      <section className={seccion} aria-labelledby="t-ia">
        <div className="contenedor grid gap-8 py-14 md:grid-cols-2 md:items-center md:gap-12 md:py-18">
          <div className="flex flex-col items-start gap-4">
            <h2 id="t-ia" className="text-[26px] font-bold sm:text-3xl lg:text-4xl">
              {t("aiTitle")}
            </h2>
            <p className="text-[17px] leading-relaxed text-tenue">{t("aiText")}</p>
            <Boton href="/ai?ejemplo=1#t-encaje" flecha>
              {t("aiCta")}
            </Boton>
            <Link href="/ai#t-encaje" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-acento">
              {t("aiOwn")}
              <Flecha />
            </Link>
          </div>
          <figure className="m-0 flex flex-col gap-2 rounded-2xl border border-linea bg-superficie p-5 sm:p-6">
            <figcaption className="text-sm font-semibold">{t("aiSample")}</figcaption>
            <p className="line-clamp-12 text-sm leading-relaxed whitespace-pre-line text-tenue">{ta("example")}</p>
          </figure>
        </div>
      </section>

      {/* Webs de ejemplo para negocios */}
      <section className={seccion} aria-labelledby="t-ejemplos">
        <div className="contenedor grid gap-8 py-14 md:grid-cols-[5fr_6fr] md:items-center md:gap-12 md:py-18">
          <div className="flex flex-col gap-4">
            <h2 id="t-ejemplos" className="text-[26px] font-bold sm:text-3xl lg:text-4xl">
              {t("examplesTitle")}
            </h2>
            <p className="text-[17px] leading-relaxed text-tenue">{t("examplesText")}</p>
            <Boton href="/examples" flecha>
              {t("examplesCta")}
            </Boton>
          </div>
          <div aria-hidden="true" className="grid grid-cols-2 gap-3">
            {["motos-valles", "gimnasio-vatio", "restaurante-brasa", "peluqueria-nuca"].map((id) => (
              <div key={id} className="relative aspect-[8/5] overflow-hidden rounded-xl border border-linea bg-chip">
                <Image src={`/ejemplos/${id}.webp`} alt="" fill sizes="(min-width: 768px) 25vw, 45vw" className="object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="contenedor pt-4 pb-14 md:pb-18" aria-labelledby="t-contacto">
        <div className="flex flex-col gap-6 rounded-3xl bg-invertido p-7 text-sobre-invertido sm:p-10 md:flex-row md:items-center md:justify-between lg:p-14">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 id="t-contacto" className="text-[30px] font-semibold tracking-tight sm:text-4xl">
              {t("contactTitle")}
            </h2>
            <p className="text-[17px] leading-relaxed">{t("contactText")}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Boton href="/contact#formulario">{t("contactEmail")}</Boton>
            {github && (
              <a
                href={github}
                target="_blank"
                rel="me noopener"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-tenue px-5 text-[15px] font-medium hover:border-sobre-invertido"
              >
                GitHub
                <Externo />
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
