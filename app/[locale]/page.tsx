import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import TarjetaArticulo from "@/components/blog/TarjetaArticulo";
import DatosEstructurados from "@/components/DatosEstructurados";
import Entrada from "@/components/inicio/Entrada";
import Especializacion from "@/components/inicio/Especializacion";
import ExperienciaInicio from "@/components/inicio/ExperienciaInicio";
import ProduccionInicio from "@/components/inicio/ProduccionInicio";
import FondoRed from "@/components/inicio/FondoRed";
import DiagramaPerfil from "@/components/inicio/DiagramaPerfil";
import EnlaceCV from "@/components/EnlaceCV";
import Pendiente from "@/components/Pendiente";
import { Consola, ListaProyectos, PanelConexiones, ProveedorExplorar } from "@/components/inicio/Explorar";
import Boton from "@/components/ui/Boton";
import { Etiqueta, ListaGuion } from "@/components/ui/Basicos";
import { Externo, Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";
import { type IdiomaContenido } from "@/lib/contenido/esquemas";
import { enIdioma } from "@/lib/contenido/idioma";
import { listarArticulos, listarProyectos, obtenerPerfil } from "@/lib/contenido/leer";
import { metadatosPagina } from "@/lib/metadatos";
import { construirDatosInicio } from "@/lib/datosInicio";

export const generateMetadata = () => metadatosPagina("home", "");

export default async function Inicio() {
  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations("home");
  const tp = await getTranslations("pending");
  const perfil = obtenerPerfil();
  const articulos = listarArticulos().slice(0, 2);
  const ciudad = perfil.ubicacion.split(",")[0];

  const busca = enIdioma(perfil.busca, idioma);
  const desarrollo = enIdioma(perfil.desarrollo, idioma);
  const complementario = enIdioma(perfil.complementario, idioma);
  const { email, github } = perfil.contacto;

  const tproy = await getTranslations("projects");
  const datosInicio = await construirDatosInicio(idioma);
  const seccion = "border-t border-linea";
  const actual = perfil.experiencia[0];
  const PRODUCCION = ["mi-jornada", "sudokus", "nimbo", "recetario", "presupuestador"];
  const enProduccion = listarProyectos()
    .filter((p) => PRODUCCION.includes(p.slug) && p.datos.estado === "produccion")
    .map((p) => ({ slug: p.slug, titulo: p.textos[idioma]?.datos.titulo ?? p.textos.es!.datos.titulo }));

  return (
    <>
      <DatosEstructurados idioma={idioma} />
      <ProveedorExplorar datos={datosInicio}>
        {/* Entrada: título con el cable, mensaje y accesos */}
        <section className="relative isolate overflow-hidden">
          <FondoRed />
          <div className="contenedor flex min-h-[calc(100svh-5rem)] flex-col justify-center gap-10 py-14 md:gap-12 md:py-20">
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-linea bg-superficie/70 px-3.5 py-1.5 text-[13px] text-tenue backdrop-blur">
              <span aria-hidden="true" className="size-2 rounded-full bg-exito" />
              {perfil.nombre} · {enIdioma(perfil.rol, idioma)} · {t("status", { ciudad })}
            </span>
            <Entrada linea1={t("heroLine1")} linea2={t("heroLine2")} />
            <div className="flex max-w-3xl flex-col gap-7">
              <div className="flex flex-col gap-3">
                <p className="text-xl font-semibold leading-snug text-texto sm:text-2xl">{t("subtitle")}</p>
                <p className="text-lg leading-relaxed text-tenue sm:text-xl">{t("subtitleDetail")}</p>
              </div>
              <p className="text-lg leading-relaxed sm:text-xl lg:text-[22px]">{t("subtitleExperience")}</p>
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
              <Link href="/ask" className="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-medium text-acento">
                {t("ctaAsk")}
                <Flecha />
              </Link>
            </div>
          </div>
        </section>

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

        {/* Proyectos en producción */}
        <ProduccionInicio
          titulo={t("prodTitle")}
          mensaje={t("prodText")}
          proyectos={enProduccion}
          enlace={t("allProjects")}
        />

        {/* Consola y lo que busco */}
        <section className="contenedor grid gap-6 py-12 md:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-stretch">
          <Consola />
          <aside className="flex flex-col gap-3.5 self-start rounded-2xl border border-linea bg-superficie p-5 sm:p-6">
            <h2 className="text-[15px] font-semibold">{t("lookingFor")}</h2>
            {busca ? <ListaGuion items={busca} className="text-[15px]" /> : <Pendiente>{tp("field")}</Pendiente>}
          </aside>
        </section>

        {/* Cuadro de conexiones */}
        <section className="contenedor pb-12 md:pb-16">
          <PanelConexiones />
        </section>

        {/* Proyectos */}
        <section id="proyectos" className="border-t border-linea" aria-labelledby="t-proyectos">
          <div className="contenedor flex flex-col gap-8 py-14 md:py-18">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-2.5">
                <Etiqueta>{t("projectsLabel")}</Etiqueta>
                <h2 id="t-proyectos" className="text-[26px] font-bold sm:text-3xl lg:text-4xl">
                  {tproy("intro")}
                </h2>
              </div>
              <Link href="/projects" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-acento">
                {t("allProjects")}
                <Flecha />
              </Link>
            </div>
            <ListaProyectos />
          </div>
        </section>
      </ProveedorExplorar>

      {/* Webs de ejemplo para negocios */}
      <section className={seccion} aria-labelledby="t-ejemplos">
        <div className="contenedor grid gap-8 py-14 md:grid-cols-[5fr_6fr] md:items-center md:gap-12 md:py-18">
          <div className="flex flex-col gap-4">
            <Etiqueta>{t("examplesLabel")}</Etiqueta>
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

      {/* Lo que aporto */}
      <section className={seccion} aria-labelledby="t-aporto">
        <div className="contenedor flex flex-col gap-9 py-14 md:py-18">
          <div className="flex flex-col gap-2.5">
            <Etiqueta>{t("offerLabel")}</Etiqueta>
            <h2 id="t-aporto" className="max-w-3xl text-[28px] font-semibold tracking-tight sm:text-4xl lg:text-[40px]">
              {t("offerTitle")}
            </h2>
          </div>
          <DiagramaPerfil />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-3.5 rounded-2xl border border-linea bg-superficie p-6 sm:p-7">
              <h3 className="text-[22px] font-semibold">{t("devTitle")}</h3>
              {desarrollo ? <ListaGuion items={desarrollo} className="text-[15px]" /> : <Pendiente>{tp("field")}</Pendiente>}
            </div>
            <div className="flex flex-col gap-3.5 rounded-2xl bg-chip p-6 sm:p-7">
              <h3 className="text-[22px] font-semibold">
                {t("sysTitle")} <span className="text-[13px] font-normal text-tenue">· {t("sysNote")}</span>
              </h3>
              {complementario ? <ListaGuion items={complementario.slice(0, 4)} className="text-[15px]" /> : <Pendiente>{tp("field")}</Pendiente>}
              <Link href="/about" className="inline-flex min-h-11 items-center text-[15px] font-medium text-acento">
                {t("seeAbout")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className={seccion} aria-labelledby="t-blog">
        <div className="contenedor grid gap-6 py-12 md:py-14 lg:grid-cols-[4fr_7fr] lg:gap-16">
          <div className="flex flex-col gap-3.5">
            <Etiqueta>{t("blogLabel")}</Etiqueta>
            <h2 id="t-blog" className="text-[28px] font-semibold tracking-tight sm:text-4xl">
              {t("blogTitle")}
            </h2>
          </div>
          {articulos.length > 0 ? (
            <div className="flex flex-col gap-4">
              <ul className="grid gap-5 md:grid-cols-2">
                {articulos.map((a) => (
                  <li key={a.slug}>
                    <TarjetaArticulo entrada={a} idioma={idioma} />
                  </li>
                ))}
              </ul>
              <Link href="/blog" className="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-medium text-acento">
                {t("blogAll")}
                <Flecha />
              </Link>
            </div>
          ) : (
            <div className="flex flex-col justify-center gap-2.5 rounded-2xl border border-dashed border-linea p-6">
              <span className="text-[17px] font-medium">{t("blogSoon")}</span>
              <span className="text-[15px] text-tenue">{t("blogText")}</span>
            </div>
          )}
        </div>
      </section>

      {/* Contacto */}
      <section className="contenedor pt-4 pb-14 md:pb-18">
        <div className="flex flex-col gap-6 rounded-3xl bg-invertido p-7 text-sobre-invertido sm:p-10 md:flex-row md:items-center md:justify-between lg:p-14">
          <div className="flex flex-col gap-3">
            <h2 className="text-[34px] font-semibold tracking-tight sm:text-5xl lg:text-[52px]">{t.rich("contactTitle", { acento: (x) => x })}</h2>
            {email && (
              <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center text-[15px] sm:text-xl">
                {email}
              </a>
            )}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            {email && <Boton href="/contact#formulario">{t("contactEmail")}</Boton>}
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
