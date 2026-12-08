import { defineRouting } from "next-intl/routing";

/**
 * Idiomas publicados: castellano e inglés. Para añadir otro basta con
 * incluir su código aquí y crear messages/<código>.json (y su contenido): las rutas no cambian.
 */
export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  // Siempre con prefijo (/es/..., /en/...); en "/" se elige según el navegador
  localePrefix: "always",
  // La cookie que recuerda el idioma solo viaja por HTTPS
  localeCookie: { secure: true },
  // Sin cabecera Link: apuntaba x-default a «/», que redirige. El hreflang va en los metadatos y el sitemap
  alternateLinks: false,
});

export type Idioma = (typeof routing.locales)[number];
