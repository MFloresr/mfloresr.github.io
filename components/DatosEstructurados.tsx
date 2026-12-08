import JsonLd from "@/components/JsonLd";
import { enIdioma, nombreTecnologia } from "@/lib/contenido/idioma";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import { obtenerPerfil, obtenerTecnologias } from "@/lib/contenido/leer";
import { SITE_URL } from "@/lib/sitio";

/**
 * Datos estructurados (schema.org) de la portada: la web, la página de perfil y la persona.
 * Solo datos públicos confirmados; los perfiles pendientes (null) no se incluyen.
 */
export default function DatosEstructurados({ idioma }: { idioma: IdiomaContenido }) {
  const perfil = obtenerPerfil();
  const { github, linkedin } = perfil.contacto;
  const [ciudad, region] = perfil.ubicacion.split(",").map((s) => s.trim());
  const url = `${SITE_URL}/${idioma}`;
  const persona = {
    "@type": "Person",
    "@id": `${SITE_URL}/#persona`,
    name: perfil.nombre,
    url,
    jobTitle: enIdioma(perfil.rol, idioma) ?? undefined,
    address: { "@type": "PostalAddress", addressLocality: ciudad, addressRegion: region, addressCountry: "ES" },
    knowsAbout: obtenerTecnologias()
      .filter((t) => t.destacada)
      .map((t) => nombreTecnologia(t, idioma)),
    sameAs: [github, linkedin].filter(Boolean),
  };

  return (
    <JsonLd
      datos={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebSite", "@id": `${SITE_URL}/#web`, url: SITE_URL, name: perfil.nombre, inLanguage: ["es", "en"], publisher: { "@id": persona["@id"] } },
          { "@type": "ProfilePage", url, inLanguage: idioma, isPartOf: { "@id": `${SITE_URL}/#web` }, mainEntity: persona },
        ],
      }}
    />
  );
}
