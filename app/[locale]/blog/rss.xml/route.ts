import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Idioma } from "@/i18n/routing";
import { listarArticulos } from "@/lib/contenido/leer";
import { NOMBRE, urlAbsoluta } from "@/lib/sitio";

// Canal RSS del blog, uno por idioma, generado al compilar
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

const xml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }) {
  const idioma = (await params).locale as Idioma;
  if (!routing.locales.includes(idioma)) notFound();
  const t = await getTranslations({ locale: idioma, namespace: "meta.blog" });

  const entradas = listarArticulos()
    .flatMap((a) => {
      const texto = a.textos[idioma]?.datos;
      return texto && !texto.borrador ? [{ url: urlAbsoluta(idioma, `/blog/${a.slug}`), texto }] : [];
    })
    .map(
      ({ url, texto }) => `    <item>
      <title>${xml(texto.titulo)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(texto.fecha).toUTCString()}</pubDate>
      <description>${xml(texto.resumen)}</description>
    </item>`,
    );

  const canal = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xml(`${t("title")} · ${NOMBRE}`)}</title>
    <link>${urlAbsoluta(idioma, "/blog")}</link>
    <description>${xml(t("description"))}</description>
    <language>${idioma}</language>
${entradas.join("\n")}
  </channel>
</rss>
`;
  return new Response(canal, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
