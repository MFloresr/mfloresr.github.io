import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import type { Idioma } from "@/i18n/routing";
import { NOMBRE, SITE_URL, alternativas, imagenCompartir, urlAbsoluta } from "./sitio";

type ClavePagina = "home" | "projects" | "examples" | "about" | "technologies" | "blog" | "ai" | "contact";

/** Código Open Graph de cada idioma publicado. */
const LOCALE_OG: Record<Idioma, string> = { es: "es_ES", en: "en_GB" };

/**
 * Metadatos comunes de una página: título, descripción, canónica, hreflang y Open Graph.
 * `ruta` es la ruta sin idioma ("" para el inicio, "/projects", ...).
 */
export async function metadatosPagina(clave: ClavePagina, ruta: string): Promise<Metadata> {
  const idioma = (await getLocale()) as Idioma;
  const t = await getTranslations("meta");
  // Título para buscadores (descriptivo, máx. 60 caracteres); el corto (`title`) queda para los H1 y las imágenes
  const titulo = t(`${clave}.seoTitle`);
  const descripcion = t(`${clave}.description`);
  const imagen = imagenCompartir(clave === "home" ? `site-${idioma}.jpg` : `seccion-${clave}-${idioma}.jpg`, titulo);

  return {
    metadataBase: new URL(SITE_URL),
    title: titulo,
    description: descripcion,
    alternates: {
      canonical: urlAbsoluta(idioma, ruta),
      languages: alternativas(ruta),
      // El blog anuncia su canal RSS para los lectores de noticias
      ...(clave === "blog" && { types: { "application/rss+xml": urlAbsoluta(idioma, "/blog/rss.xml") } }),
    },
    openGraph: {
      type: "website",
      siteName: NOMBRE,
      title: titulo,
      description: descripcion,
      url: urlAbsoluta(idioma, ruta),
      locale: LOCALE_OG[idioma],
      alternateLocale: Object.entries(LOCALE_OG).filter(([i]) => i !== idioma).map(([, codigo]) => codigo),
      images: imagen.openGraph,
    },
    twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: imagen.twitter },
  };
}
