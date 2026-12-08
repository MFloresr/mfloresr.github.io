import { getLocale, getTranslations } from "next-intl/server";
import FueraDeCierrePropio from "@/components/layout/FueraDeCierrePropio";
import Pendiente from "@/components/Pendiente";
import { enIdioma } from "@/lib/contenido/idioma";
import { Link } from "@/i18n/navigation";
import { obtenerPerfil } from "@/lib/contenido/leer";

export default async function Pie() {
  const t = await getTranslations("footer");
  const tn = await getTranslations("nav");
  const tp = await getTranslations("pending");
  const perfil = obtenerPerfil();
  const rol = enIdioma(perfil.rol, await getLocale());
  const { linkedin, github } = perfil.contacto;

  const enlaces = [
    { clave: "github", url: github },
    { clave: "linkedin", url: linkedin },
  ] as const;

  const roles = t.raw("openRoles") as string[];
  const modos = t.raw("openModes") as string[];

  return (
    <footer className="border-t border-linea">
      <FueraDeCierrePropio>
        <section aria-labelledby="t-disponible" className="contenedor flex flex-col gap-5 py-10">
          <h2 id="t-disponible" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {t("openTitle")}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { titulo: t("openLooking"), items: roles },
              { titulo: t("openModeTitle"), items: modos },
            ].map((g) => (
              <div key={g.titulo} className="flex flex-col gap-2.5">
                <p className="text-[15px] text-tenue">{g.titulo}</p>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((x) => (
                    <li key={x} className="rounded-full border border-linea bg-superficie px-3.5 py-1.5 text-sm font-medium">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </FueraDeCierrePropio>
      <div className="contenedor flex flex-col gap-4 border-t border-linea py-8 text-sm first:border-t-0 md:flex-row md:items-center md:justify-between">
        <p>
          <strong className="font-semibold">{perfil.nombre}</strong>{" "}
          <span className="text-tenue">
            · {rol ?? tp("label")} · {perfil.ubicacion.split(",")[0]}
          </span>
        </p>
        <ul aria-label={t("links")} className="flex flex-wrap items-center gap-5">
          {(["examples", "technologies"] as const).map((clave) => (
            <li key={clave}>
              <Link href={`/${clave}`} className="inline-flex min-h-11 items-center text-tenue hover:text-texto">
                {tn(clave)}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className="inline-flex min-h-11 items-center text-tenue hover:text-texto">
              {t("email")}
            </Link>
          </li>
          {enlaces.map(({ clave, url }) => (
            <li key={clave}>
              {url ? (
                <a href={url} className="inline-flex min-h-11 items-center text-tenue hover:text-texto" rel="me noopener" target="_blank">
                  {t(clave)}
                </a>
              ) : (
                <Pendiente>{t(clave)}</Pendiente>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="contenedor border-t border-linea py-2 text-sm">
        <ul aria-label={t("legalLinks")} className="flex flex-wrap items-center gap-x-5">
          {(["legal", "privacy", "cookies"] as const).map((clave) => (
            <li key={clave}>
              <Link href={`/${clave}`} className="inline-flex min-h-11 items-center text-tenue hover:text-texto">
                {t(`${clave}Page`)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
