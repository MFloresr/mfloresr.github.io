import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// next-intl lee la configuración de cada petición desde i18n/request.ts
const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// Cabeceras de seguridad para todas las respuestas. La web no carga nada de otros dominios (el contador de
// visitas se sirve desde el propio), así que la política solo admite recursos propios. Los scripts en línea se permiten porque Next.js los usa para hidratar las
// páginas estáticas: exigir un nonce obligaría a generarlas en cada visita.
const enDesarrollo = process.env.NODE_ENV === "development";

const politicaContenido = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${enDesarrollo ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(enDesarrollo ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const cabecerasSeguridad = [
  { key: "Content-Security-Policy", value: politicaContenido },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: cabecerasSeguridad }];
  },
  // El dominio propio es el canónico: la dirección antigua de Vercel redirige a él conservando la ruta.
  // Solo afecta a ese host; las vistas previas (otros hosts de vercel.app) siguen funcionando.
  async redirects() {
    return [
      // La página «Pregunta a la IA» se unió con «IA en desarrollo»
      { source: "/:locale(es|en)/ask", destination: "/:locale/ai", permanent: true },
      // Dirección habitual de los lectores de noticias
      { source: "/feed.xml", destination: "/es/blog/rss.xml", permanent: true },
      // Idiomas retirados (catalán y francés): las URL antiguas ya indexadas pasan a castellano e inglés
      { source: "/ca/:path*", destination: "/es/:path*", permanent: true },
      { source: "/fr/:path*", destination: "/en/:path*", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "mfloresr-portfolio.vercel.app" }],
        destination: "https://mfloresr.com/:path*",
        permanent: true,
      },
    ];
  },
  // Las rutas de IA leen el contenido (content/ y el CV) al ejecutarse: hay que incluirlo en la función.
  // Las capturas también, porque la lectura de proyectos comprueba que existen.
  outputFileTracingIncludes: {
    "/api/ia/*": ["./content/**/*", "./cv/datos.js", "./public/proyectos/**/*"],
  },
};

export default withNextIntl(nextConfig);
