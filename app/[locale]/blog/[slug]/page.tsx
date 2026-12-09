import type { Metadata } from "next";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import BarraProgreso from "@/components/blog/BarraProgreso";
import IndiceLateral from "@/components/blog/IndiceLateral";
import { fechaLocal } from "@/components/blog/TarjetaArticulo";
import JsonLd, { migas } from "@/components/JsonLd";
import Pendiente from "@/components/Pendiente";
import Boton from "@/components/ui/Boton";
import TarjetaProyecto from "@/components/proyectos/TarjetaProyecto";
import { Link } from "@/i18n/navigation";
import { routing, type Idioma } from "@/i18n/routing";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import { listarArticulos, obtenerPerfil, obtenerProyecto, textoArticulo } from "@/lib/contenido/leer";
import { Mdx, extraerIndice } from "@/lib/contenido/mdx";
import { NOMBRE, SITE_URL, imagenCompartir, urlAbsoluta } from "@/lib/sitio";
import { recortar } from "@/lib/sitio";

// Solo existen los artículos de content/blog (sin borradores en producción)
export const dynamicParams = false;

export function generateStaticParams() {
  return listarArticulos().map((a) => ({ slug: a.slug }));
}

function buscar(slug: string) {
  return listarArticulos().find((a) => a.slug === slug) ?? null;
}

export async function generateMetadata({ params }: PageProps<"/[locale]/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entrada = buscar(slug);
  if (!entrada) return {};
  const idioma = (await getLocale()) as Idioma;
  const { texto, traducido, idioma: idiomaTexto } = textoArticulo(entrada, idioma);
  const ruta = `/blog/${slug}`;
  // La imagen es la del idioma en el que está escrito el texto que se muestra
  const imagen = imagenCompartir(`blog-${slug}-${idiomaTexto}.jpg`, texto.datos.titulo);
  // hreflang solo para los idiomas en los que existe el artículo
  const idiomasTexto = routing.locales.filter((i) => entrada.textos[i]);
  const languages = {
    ...Object.fromEntries(idiomasTexto.map((i) => [i, urlAbsoluta(i, ruta)])),
    "x-default": urlAbsoluta(idiomasTexto.includes("es") ? "es" : idiomasTexto[0], ruta),
  };
  return {
    metadataBase: new URL(SITE_URL),
    title: `${texto.datos.tituloSeo ?? texto.datos.titulo} · ${NOMBRE}`,
    description: recortar(texto.datos.resumen),
    alternates: { canonical: urlAbsoluta(idioma, ruta), languages },
    // Una página sin traducción no se indexa: remite a la versión original
    robots: traducido && !texto.datos.borrador ? undefined : { index: false },
    openGraph: {
      type: "article",
      title: texto.datos.titulo,
      description: recortar(texto.datos.resumen),
      url: urlAbsoluta(idioma, ruta),
      publishedTime: texto.datos.fecha,
      locale: idiomaTexto === "es" ? "es_ES" : "en_GB",
      alternateLocale: idiomasTexto.filter((i) => i !== idioma).map((i) => (i === "es" ? "es_ES" : "en_GB")),
      images: imagen.openGraph,
      ...(texto.datos.actualizado && { modifiedTime: texto.datos.actualizado }),
    },
    twitter: { card: "summary_large_image", title: texto.datos.titulo, description: recortar(texto.datos.resumen), images: imagen.twitter },
  };
}

export default async function PaginaArticulo({ params }: PageProps<"/[locale]/blog/[slug]">) {
  const { slug } = await params;
  const entrada = buscar(slug);
  if (!entrada) notFound();

  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations("blog");
  const formato = await getFormatter();
  const { texto, idioma: idiomaTexto, traducido } = textoArticulo(entrada, idioma);
  const d = texto.datos;
  const indice = extraerIndice(texto.cuerpo);
  const tArticulo = await getTranslations("article");
  const relacionados = d.proyectos.map((p) => obtenerProyecto(p)!).filter(Boolean);
  // La caja final remite al primer proyecto del artículo; si no tiene, a esta misma web
  const proyecto = relacionados[0] ?? null;
  const tituloProyecto = proyecto ? (proyecto.textos[idioma] ?? proyecto.textos.es)!.datos.titulo : "";
  const repositorioWeb = `${obtenerPerfil().contacto.github ?? ""}/mfloresr.github.io`;
  const fecha = (iso: string) => formato.dateTime(fechaLocal(iso), { dateStyle: "long" });

  const url = urlAbsoluta(idioma, `/blog/${slug}`);
  // Solo se describen las páginas que se indexan (traducidas y publicadas)
  const indexable = traducido && !d.borrador;
  const articulo = {
    "@context": "https://schema.org",
    "@type": ["BlogPosting", "TechArticle"],
    headline: d.titulo,
    description: d.resumen,
    url,
    mainEntityOfPage: url,
    inLanguage: idiomaTexto,
    datePublished: d.fecha,
    dateModified: d.actualizado ?? d.fecha,
    image: `${SITE_URL}/og/blog-${slug}-${idiomaTexto}.jpg`,
    keywords: d.etiquetas.join(", "),
    author: { "@type": "Person", name: NOMBRE, url: `${SITE_URL}/${idioma}` },
  };

  return (
    <article className="contenedor flex flex-col gap-10 py-10 md:py-14">
      {indexable && <JsonLd datos={articulo} />}
      {indexable && (
        <JsonLd
          datos={migas([
            { nombre: NOMBRE, url: `${SITE_URL}/${idioma}` },
            { nombre: t("back"), url: urlAbsoluta(idioma, "/blog") },
            { nombre: d.titulo, url },
          ])}
        />
      )}
      <BarraProgreso objetivo="#cuerpo-articulo" />
      <header className="flex max-w-3xl flex-col gap-5">
        <Link href="/blog" className="inline-flex min-h-11 items-center text-sm text-tenue hover:text-texto">
          ← {t("back")}
        </Link>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[13px] text-tenue">
          <span className="text-acento">{t(`categoryNames.${d.categoria}`)}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={d.fecha}>{fecha(d.fecha)}</time>
          <span aria-hidden="true">·</span>
          <span>{t("readingTime", { minutos: texto.minutos })}</span>
        </p>
        <h1 className="text-[36px] leading-tight font-semibold tracking-[-0.03em] sm:text-5xl" lang={idiomaTexto}>
          {d.titulo}
        </h1>
        <p className="text-lg leading-relaxed text-tenue sm:text-xl" lang={idiomaTexto}>
          {d.resumen}
        </p>
        {d.actualizado && <p className="font-mono text-xs text-tenue">{t("updated", { fecha: fecha(d.actualizado) })}</p>}
        {d.borrador && <Pendiente>{t("draftNotice")}</Pendiente>}
        {!traducido && (
          <div className="flex flex-wrap items-center gap-3">
            <Pendiente>{t("notTranslated")}</Pendiente>
            <Link href={`/blog/${slug}`} locale={idiomaTexto as Idioma} className="text-[15px] font-medium text-acento underline underline-offset-4">
              {t("readOriginal", { idioma: t(`languages.${idiomaTexto}`) })}
            </Link>
          </div>
        )}
        {d.etiquetas.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {d.etiquetas.map((e) => (
              <li key={e}>
                <Link href={`/blog/tag/${e}`} className="inline-flex min-h-11 items-center rounded-md border border-linea bg-chip px-3 text-[13px] text-tenue transition-colors hover:border-transparent hover:bg-acento-suave hover:text-acento">
                  #{e}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className={indice.length > 1 ? "grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,48rem)_16rem] lg:gap-16" : undefined}>
        {indice.length > 1 && (
          <div className="min-w-0 lg:order-2">
            <IndiceLateral indice={indice} titulo={tArticulo("toc")} />
          </div>
        )}
        <div id="cuerpo-articulo" className="prosa min-w-0 max-w-3xl lg:order-1" lang={idiomaTexto}>
          <Mdx fuente={texto.cuerpo} />
        </div>
      </div>

      <aside aria-labelledby="t-cierre" className="flex max-w-3xl flex-col gap-4 rounded-2xl bg-chip p-6 sm:p-8">
        <h2 id="t-cierre" className="text-[22px] font-semibold">
          {t("cta.title")}
        </h2>
        <p className="text-left text-[17px] leading-relaxed">{proyecto ? t("cta.project", { proyecto: tituloProyecto }) : t("cta.site")}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {proyecto ? (
            <>
              <Boton href={`/projects/${proyecto.slug}`} flecha>
                {t("cta.viewProject")}
              </Boton>
              {proyecto.datos.repositorio && (
                <Boton href={proyecto.datos.repositorio} variante="secundario" externo>
                  {t("cta.code")}
                </Boton>
              )}
            </>
          ) : (
            <>
              <Boton href="/ai" flecha>
                {t("cta.tryAssistant")}
              </Boton>
              <Boton href={repositorioWeb} variante="secundario" externo>
                {t("cta.code")}
              </Boton>
            </>
          )}
          <Boton href="/contact" variante="secundario">
            {t("cta.contact")}
          </Boton>
        </div>
      </aside>

      {relacionados.length > 0 && (
        <section aria-labelledby="t-relacionados" className="flex flex-col gap-4 border-t border-linea pt-10">
          <h2 id="t-relacionados" className="text-[22px] font-semibold">
            {t("related")}
          </h2>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {relacionados.map((p) => (
              <li key={p.slug}>
                <TarjetaProyecto proyecto={p} idioma={idioma} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
