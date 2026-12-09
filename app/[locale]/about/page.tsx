import { getLocale, getTranslations } from "next-intl/server";
import EnlaceCV from "@/components/EnlaceCV";
import { ListaGuion } from "@/components/ui/Basicos";
import Boton from "@/components/ui/Boton";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import { empresaEnIdioma, enIdioma } from "@/lib/contenido/idioma";
import { obtenerPerfil } from "@/lib/contenido/leer";
import { metadatosPagina } from "@/lib/metadatos";

export const generateMetadata = () => metadatosPagina("about", "/about");

export default async function SobreMi() {
  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations("about");
  const perfil = obtenerPerfil();
  const certificaciones = enIdioma(perfil.certificaciones, idioma) ?? [];
  const idiomas = enIdioma(perfil.idiomas, idioma) ?? [];

  const h2 = "text-[26px] font-bold sm:text-3xl";
  const h3 = "text-lg font-semibold";

  return (
    <div className="contenedor flex flex-col gap-14 py-14 md:py-18">
      <header className="flex max-w-3xl flex-col gap-4">
        <p className="text-left text-[15px] font-semibold text-acento">{t("kicker")}</p>
        <h1 className="text-[34px] leading-tight font-bold sm:text-5xl">{t("heading")}</h1>
        {(t.raw("bio") as string[]).map((parrafo) => (
          <p key={parrafo} className="text-left text-lg leading-relaxed">
            {parrafo}
          </p>
        ))}
      </header>

      <section aria-labelledby="t-como" className="flex flex-col gap-5">
        <h2 id="t-como" className={h2}>
          {t("howTitle")}
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {(t.raw("how") as { titulo: string; texto: string }[]).map((p) => (
            <li key={p.titulo} className="flex flex-col gap-2 rounded-2xl border border-linea bg-superficie p-5">
              <h3 className={h3}>{p.titulo}</h3>
              <p className="text-left text-[15px] leading-relaxed text-tenue">{p.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="t-trayectoria" className="flex flex-col gap-6">
        <h2 id="t-trayectoria" className={h2}>
          {t("pathTitle")}
        </h2>
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h3 className={h3}>{t("experience")}</h3>
            <ol className="border-y border-linea">
              {perfil.experiencia.map((e) => (
                <li key={`${enIdioma(e.fechas, idioma)}`} className="border-b border-linea last:border-b-0">
                  <details className="group">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3.5 hover:bg-cable/5 [&::-webkit-details-marker]:hidden">
                      <span className="flex flex-col gap-0.5">
                        <span className="text-[13px] text-tenue">{enIdioma(e.fechas, idioma)}</span>
                        <strong className="text-base font-semibold">{enIdioma(e.puesto, idioma)}</strong>
                        <span className="text-[15px] text-tenue">{empresaEnIdioma(e, idioma)}</span>
                      </span>
                      <span aria-hidden="true" className="grid size-8 flex-none place-items-center rounded-full border-2 border-borde-control transition-transform group-open:rotate-45 group-open:border-cable">
                        +
                      </span>
                    </summary>
                    <ListaGuion items={enIdioma(e.tareas, idioma) ?? []} className="pb-4 text-[15px]" />
                  </details>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className={h3}>{t("education")}</h3>
            <ul className="border-y border-linea">
              {perfil.formacion.map((f) => (
                <li key={f.fechas} className="flex flex-col gap-0.5 border-b border-linea py-3.5 last:border-b-0">
                  <span className="text-[13px] text-tenue">{f.fechas}</span>
                  <strong className="text-base font-semibold">{enIdioma(f.titulo, idioma)}</strong>
                  <span className="text-[15px] text-tenue">{f.centro}</span>
                </li>
              ))}
            </ul>
            <dl className="flex flex-col gap-3 pt-2 text-[15px]">
              <div>
                <dt className="font-semibold">{t("certifications")}</dt>
                <dd className="text-tenue">{certificaciones.join(" ")}</dd>
              </div>
              <div>
                <dt className="font-semibold">{t("languages")}</dt>
                <dd className="text-tenue">{idiomas.join(" ")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="t-capacidades" className="flex flex-col gap-5">
        <h2 id="t-capacidades" className={h2}>
          {t("skillsTitle")}
        </h2>
        <dl className="border-y border-linea">
          {(t.raw("capabilities") as { titulo: string; texto: string }[]).map((c) => (
            <div key={c.titulo} className="grid gap-1 border-b border-linea py-4 last:border-b-0 md:grid-cols-[18rem_1fr] md:gap-6">
              <dt className="font-semibold">{c.titulo}</dt>
              <dd className="text-[15px] leading-relaxed text-tenue">{c.texto}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="t-cierre" className="flex flex-col gap-6 rounded-3xl bg-invertido p-7 text-sobre-invertido sm:p-10">
        <div className="flex flex-col gap-2">
          <h2 id="t-cierre" className={h2}>
            {t("closingTitle")}
          </h2>
          <p className="text-left text-[17px] leading-relaxed">{t("closingText")}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Boton href="/ai#t-encaje" flecha>
            {t("closingFit")}
          </Boton>
          <Boton href="/contact#formulario">{t("closingContact")}</Boton>
          <EnlaceCV className="justify-center sm:ml-2" />
        </div>
      </section>
    </div>
  );
}
