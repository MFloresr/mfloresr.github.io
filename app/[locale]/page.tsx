import { getLocale, getTranslations } from "next-intl/server";
import TarjetaArticulo from "@/components/blog/TarjetaArticulo";
import EstadoProyecto from "@/components/ui/EstadoProyecto";
import CopiarCorreo from "@/components/contacto/CopiarCorreo";
import DatosEstructurados from "@/components/DatosEstructurados";
import EnlaceCV from "@/components/EnlaceCV";
import Entrada from "@/components/inicio/Entrada";
import { Consola, ProveedorExplorar } from "@/components/inicio/Explorar";
import FondoRed from "@/components/inicio/FondoRed";
import StackInicio from "@/components/inicio/StackInicio";
import { Captura, Chips, ListaGuion } from "@/components/ui/Basicos";
import Boton from "@/components/ui/Boton";
import { Externo, Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";
import { type IdiomaContenido } from "@/lib/contenido/esquemas";
import { capturasEnIdioma, enIdioma, nombreTecnologia } from "@/lib/contenido/idioma";
import { listarArticulos, listarProyectos, listarEjemplos, obtenerPerfil, obtenerTecnologias, proyectosQueUsan } from "@/lib/contenido/leer";
import { ocultar } from "@/lib/correo";
import { construirDatosInicio } from "@/lib/datosInicio";
import { metadatosPagina } from "@/lib/metadatos";

export const generateMetadata = () => metadatosPagina("home", "");

/** Los tres proyectos de la portada, con sus etiquetas principales (como mucho seis). */
const DESTACADOS = [
  { slug: "pasanaku", etiquetas: ["python", "drf", "vue", "typescript", "postgresql", "docker"] },
  { slug: "mi-jornada", etiquetas: ["python", "django", "vue", "tailwind", "supabase", "gemini"] },
  { slug: "sudokus", etiquetas: ["python", "django", "postgresql", "alpine", "tailwind", "vercel"] },
] as const;

/** El stack principal, destacado en la portada. */
const PRINCIPAL = ["python", "django", "drf", "vue", "typescript", "tailwind", "postgresql", "docker"] as const;

/** El resto de herramientas, en cuatro filas. */
const STACK = [
  { clave: "backend", ids: ["simplejwt", "php", "laravel", "apis-rest"] },
  { clave: "frontend", ids: ["javascript", "sveltekit", "angular", "astro", "pwa"] },
  { clave: "data", ids: ["sqlite", "supabase", "sanity", "pytest", "vitest", "phpunit"] },
  { clave: "infra", ids: ["linux", "git", "github-actions", "vercel", "redes"] },
] as const;

export default async function Inicio() {
  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations("home");
  const tp = await getTranslations("projects");
  const tf = await getTranslations("footer");
  const perfil = obtenerPerfil();
  const { email, github, linkedin } = perfil.contacto;
  const proyectos = listarProyectos();
  const articulos = listarArticulos().slice(0, 2);
  const tecnologias = new Map(obtenerTecnologias().map((tec) => [tec.id, tec]));
  const nombre = (id: string) => nombreTecnologia(tecnologias.get(id)!, idioma);
  const titulo = (p: (typeof proyectos)[number]) => (p.textos[idioma] ?? p.textos.es!).datos.titulo;

  const enStack = (id: string) => ({
    id,
    nombre: nombre(id),
    proyectos: proyectosQueUsan(id).map((p) => ({ slug: p.slug, titulo: titulo(p) })),
    contexto: enIdioma(tecnologias.get(id)!.contexto ?? {}, idioma),
  });
  const principal = { titulo: t("stack.main"), tecnologias: PRINCIPAL.map(enStack) };
  const grupos = STACK.map((g) => ({ titulo: t(`stack.${g.clave}`), tecnologias: g.ids.map(enStack) }));

  const seccion = "border-t border-linea";
  const envoltura = "contenedor flex flex-col gap-8 py-20 md:py-24";
  const h2 = "text-[26px] font-bold sm:text-3xl lg:text-4xl";
  const enlace = "inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-acento";
  const textoSeccion = "max-w-2xl text-lg leading-relaxed text-tenue";
  const botonCierre = "inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-tenue px-5 text-[15px] font-medium hover:border-sobre-invertido";

  return (
    <>
      <DatosEstructurados idioma={idioma} />
      <ProveedorExplorar datos={await construirDatosInicio(idioma)}>
        {/* Entrada y consola */}
        <section className="relative isolate overflow-hidden">
          <FondoRed />
          <div className="contenedor grid min-h-[calc(100svh-5rem)] items-center gap-10 py-14 md:py-18 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            <div className="flex min-w-0 flex-col gap-7">
              <p className="text-left text-[15px] font-semibold text-acento sm:text-lg">{t("kicker")}</p>
              <Entrada linea1={t("heroLine1")} linea2={t("heroLine2")} />
              <p className="max-w-2xl text-lg leading-relaxed sm:text-xl">{t("intro")}</p>
              <p className="max-w-2xl text-base leading-relaxed sm:text-lg">
                {t("negocios")}{" "}
                <Link href="/examples" className="font-semibold text-acento underline underline-offset-4">
                  {t("negociosEnlace")}
                </Link>
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Boton href="/projects" flecha>
                  {t("ctaProjects")}
                </Boton>
                <EnlaceCV className="justify-center" />
                <div className="flex flex-wrap items-center gap-4 sm:ml-2">
                  {[
                    ["GitHub", github],
                    ["LinkedIn", linkedin],
                  ].map(
                    ([nombreRed, url]) =>
                      url && (
                        <a key={nombreRed} href={url} target="_blank" rel="me noopener" className="inline-flex min-h-11 items-center gap-1 text-[15px] font-medium hover:text-acento">
                          {nombreRed}
                          <Externo />
                        </a>
                      ),
                  )}
                </div>
              </div>
            </div>
            <div className="min-w-0">
              <Consola />
            </div>
          </div>
        </section>

        {/* Tres proyectos */}
        <section id="produccion" className={seccion} aria-labelledby="t-produccion">
          <div className={envoltura}>
            <div className="flex flex-col gap-2.5">
              <h2 id="t-produccion" className={h2}>
                {t("prodTitle")}
              </h2>
              <p className={textoSeccion}>{t("prodText")}</p>
            </div>
            <ul className="grid gap-5 lg:grid-cols-3">
              {DESTACADOS.map(({ slug, etiquetas }) => {
                const p = proyectos.find((x) => x.slug === slug)!;
                return (
                  <li key={slug}>
                    <article className="flex h-full flex-col gap-3.5 rounded-2xl border border-linea bg-superficie p-4">
                      <Captura slug={slug} captura={capturasEnIdioma(p.datos, idioma)[0]} className="h-44" sizes="(min-width: 1024px) 33vw, 100vw" />
                      <span className="text-[13px] text-tenue">
                        <EstadoProyecto clave={p.datos.estado} texto={tp(`status.${p.datos.estado}`)} />
                        {" · "}
                        {p.datos.anio}
                      </span>
                      <h3 className="text-[22px] font-semibold tracking-tight">{titulo(p)}</h3>
                      <p className="text-left text-[15px] leading-relaxed text-tenue">{tp(`cases.${slug}.contexto`)}</p>
                      <p className="text-left text-[15px] leading-relaxed">
                        <strong className="font-semibold">{t("challenge")}</strong> {tp(`cases.${slug}.reto`)}
                      </p>
                      <Chips items={etiquetas.map(nombre)} pequenas />
                      <Link href={`/projects/${slug}`} className={`mt-auto ${enlace}`}>
                        {tp("viewProject")}
                        <span className="sr-only">: {titulo(p)}</span>
                        <Flecha />
                      </Link>
                    </article>
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-wrap gap-x-8">
              <Link href="/projects" className={enlace}>
                {t("allProjects", { n: proyectos.length })}
                <Flecha />
              </Link>
              <Link href="/examples" className={enlace}>
                {t("allExamples", { n: listarEjemplos().length })}
                <Flecha />
              </Link>
            </div>
          </div>
        </section>

        {/* Stack interactivo */}
        <section id="stack" className={seccion} aria-labelledby="t-stack">
          <div className={envoltura}>
            <div className="flex flex-col gap-2.5">
              <h2 id="t-stack" className={h2}>
                {t("stack.title")}
              </h2>
              <p className={textoSeccion}>{t("stack.text")}</p>
            </div>
            <StackInicio principal={principal} grupos={grupos} textos={{ otras: t("stack.others"), pista: t("stack.hint"), usan: t.raw("stack.used") as string, sinProyecto: t("stack.none") }} />
          </div>
        </section>
      </ProveedorExplorar>

      {/* Lo que aporto */}
      <section className={seccion} aria-labelledby="t-aporto">
        <div className={envoltura}>
          <div className="flex flex-col gap-2.5">
            <h2 id="t-aporto" className={h2}>
              {t("why.title")}
            </h2>
            <p className={textoSeccion}>{t("why.text")}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {(["dev", "sys"] as const).map((c) => (
              <div key={c} className={`flex flex-col gap-4 rounded-2xl p-6 sm:p-7 ${c === "dev" ? "border border-linea bg-superficie" : "bg-chip"}`}>
                <h3 className="text-[21px] font-semibold">{t(`why.${c}Title`)}</h3>
                <ListaGuion items={t.raw(`why.${c}`) as string[]} className="text-base" />
              </div>
            ))}
          </div>
          <Link href="/about" className={`self-start ${enlace}`}>
            {t("why.link")}
            <Flecha />
          </Link>
        </div>
      </section>

      {/* ¿Encajo en tu vacante? */}
      <section className="contenedor py-4" aria-labelledby="t-ia">
        <div className="flex flex-col items-start gap-5 rounded-3xl border-2 border-cable bg-superficie p-7 sm:p-10">
          <h2 id="t-ia" className={h2}>
            {t("aiTitle")}
          </h2>
          <p className="max-w-3xl text-lg leading-relaxed text-tenue">{t("aiText")}</p>
          <Boton href="/ai#t-encaje" flecha>
            {t("aiCta")}
          </Boton>
        </div>
      </section>

      {/* Blog */}
      {articulos.length > 0 && (
        <section className={seccion} aria-labelledby="t-blog">
          <div className={envoltura}>
            <div className="flex flex-col gap-2.5">
              <h2 id="t-blog" className={h2}>
                {t("blogTitle")}
              </h2>
              <p className={textoSeccion}>{t("blogText")}</p>
            </div>
            <ul className="grid gap-5 md:grid-cols-2">
              {articulos.map((a) => (
                <li key={a.slug}>
                  <TarjetaArticulo entrada={a} idioma={idioma} />
                </li>
              ))}
            </ul>
            <Link href="/blog" className={`self-start ${enlace}`}>
              {t("blogAll")}
              <Flecha />
            </Link>
          </div>
        </section>
      )}

      {/* Cierre */}
      <section className="contenedor pt-4 pb-14 md:pb-18" aria-labelledby="t-contacto">
        <div className="flex flex-col gap-7 rounded-3xl bg-invertido p-7 text-sobre-invertido sm:p-10 lg:p-14">
          <div className="flex flex-col gap-3">
            <h2 id="t-contacto" className="text-[30px] font-semibold tracking-tight sm:text-4xl">
              {t("contactTitle")}
            </h2>
            <p className="text-[17px] leading-relaxed">{tf("openTitle")}.</p>
          </div>
          <dl className="flex flex-col gap-2 text-[15px] leading-relaxed">
            {(
              [
                ["openLooking", "openRoles"],
                ["openModeTitle", "openModes"],
              ] as const
            ).map(([etiqueta, lista]) => (
              <div key={lista} className="flex flex-col gap-x-2 sm:flex-row">
                <dt className="font-semibold">{tf(etiqueta)}</dt>
                <dd>{(tf.raw(lista) as string[]).join(", ")}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Boton href="/contact#formulario">{t("contactEmail")}</Boton>
            {email && <CopiarCorreo codigo={ocultar(email)} textos={{ copiar: t("copyEmail"), copiado: t("emailCopied") }} className={botonCierre} />}
            {[
              ["LinkedIn", linkedin],
              ["GitHub", github],
            ].map(
              ([nombreRed, url]) =>
                url && (
                  <a key={nombreRed} href={url} target="_blank" rel="me noopener" className={botonCierre}>
                    {nombreRed}
                    <Externo />
                  </a>
                ),
            )}
            <EnlaceCV className="justify-center sm:ml-2" />
          </div>
        </div>
      </section>
    </>
  );
}
