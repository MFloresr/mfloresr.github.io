import { getLocale, getTranslations } from "next-intl/server";
import CorreoOculto from "@/components/contacto/CorreoOculto";
import DiagramaPerfil from "@/components/inicio/DiagramaPerfil";
import EnlaceCV from "@/components/EnlaceCV";
import Pendiente from "@/components/Pendiente";
import { ListaGuion } from "@/components/ui/Basicos";
import { Flecha } from "@/components/ui/Iconos";
import { Link } from "@/i18n/navigation";
import type { IdiomaContenido } from "@/lib/contenido/esquemas";
import { enIdioma } from "@/lib/contenido/idioma";
import { obtenerPerfil } from "@/lib/contenido/leer";
import { ocultar } from "@/lib/correo";
import { metadatosPagina } from "@/lib/metadatos";

export const generateMetadata = () => metadatosPagina("about", "/about");

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3.5">
      <h2 className="text-[22px] font-semibold tracking-tight sm:text-[26px]">{titulo}</h2>
      {children}
    </section>
  );
}

export default async function SobreMi() {
  const idioma = (await getLocale()) as IdiomaContenido;
  const t = await getTranslations("about");
  const tc = await getTranslations("contact");
  const tp = await getTranslations("pending");
  const perfil = obtenerPerfil();
  const pendiente = <Pendiente>{tp("field")}</Pendiente>;

  const certificaciones = enIdioma(perfil.certificaciones, idioma);
  const idiomas = enIdioma(perfil.idiomas, idioma);
  const competencias = enIdioma(perfil.competencias, idioma);
  const busca = enIdioma(perfil.busca, idioma);
  const desarrollo = enIdioma(perfil.desarrollo, idioma);
  const intro = enIdioma(perfil.complementarioIntro, idioma);
  const complementario = enIdioma(perfil.complementario, idioma);
  const { email } = perfil.contacto;

  return (
    <div className="contenedor grid gap-12 py-14 md:py-18 lg:grid-cols-[4fr_8fr] lg:gap-18">
      <aside className="flex flex-col gap-5 lg:sticky lg:top-6 lg:self-start">
        <div className="flex flex-col gap-1">
          <strong className="text-lg font-semibold">{perfil.nombre}</strong>
          <span className="font-mono text-[13px] text-tenue">{perfil.ubicacion}</span>
        </div>
        <div className="flex flex-col items-start gap-2.5">
          <EnlaceCV />
          {email && (
            <CorreoOculto codigo={ocultar(email)} mostrar={tc("showEmail")} className="text-[15px] font-medium text-acento" />
          )}
        </div>
      </aside>

      <div className="flex flex-col gap-12">
        <header className="flex flex-col gap-4.5">
          <h1 className="text-[44px] font-semibold tracking-[-0.03em] sm:text-6xl">{t("intro")}</h1>
          {(t.raw("bio") as string[]).map((parrafo, i) => (
            <p key={i} className={i === 0 ? "text-lg leading-normal sm:text-[22px]" : "text-[17px] leading-relaxed text-tenue"}>
              {parrafo}
            </p>
          ))}
        </header>

        <Seccion titulo={t("lookingFor")}>{busca ? <ListaGuion items={busca} className="text-[17px]" /> : pendiente}</Seccion>

        <DiagramaPerfil />

        <Seccion titulo={t("development")}>
          {desarrollo ? <ListaGuion items={desarrollo} className="text-[17px]" /> : pendiente}
          <Link href="/projects" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-acento">
            {t("projectsLink")}
            <Flecha />
          </Link>
        </Seccion>

        <Seccion titulo={t("experience")}>
          <ol className="border-y border-linea">
            {perfil.experiencia.map((e, i) => {
              const tareas = enIdioma(e.tareas, idioma);
              return (
                <li key={e.empresa} className="border-b border-linea last:border-b-0">
                  <details open={i === 0} className="group">
                    <summary className="grid min-h-11 cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-4.5 hover:bg-cable/5 sm:grid-cols-[180px_minmax(0,1fr)_auto] [&::-webkit-details-marker]:hidden">
                      <span className="col-span-full text-[13px] leading-6 text-tenue sm:col-span-1">{enIdioma(e.fechas, idioma) ?? pendiente}</span>
                      <strong className="text-[17px] font-semibold">
                        {enIdioma(e.puesto, idioma) ?? pendiente} <span className="font-normal text-tenue">· {e.empresa}</span>
                      </strong>
                      <span aria-hidden="true" className="grid size-8 place-items-center rounded-full border-2 border-borde-control transition-transform group-open:rotate-45 group-open:border-cable">
                        +
                      </span>
                    </summary>
                    {tareas && (
                      <div className="grid gap-2 pb-5 sm:grid-cols-[180px_1fr] sm:gap-4">
                        <div className="hidden sm:block" />
                        <ListaGuion items={tareas} className="text-[15px]" />
                      </div>
                    )}
                  </details>
                </li>
              );
            })}
          </ol>
        </Seccion>

        <Seccion titulo={t("education")}>
          <ul className="border-y border-linea">
            {perfil.formacion.map((f, i) => {
              const titulo = enIdioma(f.titulo, idioma);
              return (
                <li key={i} className="grid gap-2 py-4.5 sm:grid-cols-[180px_1fr] sm:gap-4">
                  <span className="font-mono text-[13px] leading-6 text-tenue">{f.fechas ?? <Pendiente>{tp("dates")}</Pendiente>}</span>
                  <div className="flex flex-col items-start gap-2">
                    {titulo ? <strong className="text-[17px] font-semibold">{titulo}</strong> : pendiente}
                    {f.centro ? <span className="text-tenue">{f.centro}</span> : <Pendiente>{tp("school")}</Pendiente>}
                  </div>
                </li>
              );
            })}
          </ul>
          {certificaciones && (
            <div className="flex flex-col gap-2 pt-2">
              <h3 className="font-mono text-[13px] text-tenue">{t("certifications")}</h3>
              <ListaGuion items={certificaciones} className="text-[15px]" />
            </div>
          )}
        </Seccion>

        <Seccion titulo={t("systems")}>
          {intro ? <p className="text-[17px] leading-relaxed text-tenue">{intro}</p> : pendiente}
          {complementario ? (
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {complementario.map((item) => (
                <li key={item} className="flex gap-2.5 border-b border-linea py-3 leading-normal">
                  <span aria-hidden="true" className="text-acento">
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            pendiente
          )}
        </Seccion>

        <div className="grid gap-12 sm:grid-cols-2 sm:gap-8">
          <Seccion titulo={t("skills")}>{competencias ? <ListaGuion items={competencias} className="text-[15px]" /> : pendiente}</Seccion>
          <Seccion titulo={t("languages")}>{idiomas ? <ListaGuion items={idiomas} className="text-[15px]" /> : pendiente}</Seccion>
        </div>
      </div>
    </div>
  );
}
