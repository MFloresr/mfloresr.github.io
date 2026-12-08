import { getTranslations } from "next-intl/server";
import EnlaceCV from "@/components/EnlaceCV";
import Pendiente from "@/components/Pendiente";
import CorreoOculto from "@/components/contacto/CorreoOculto";
import FormularioContacto from "@/components/contacto/FormularioContacto";
import { obtenerPerfil } from "@/lib/contenido/leer";
import { ocultar } from "@/lib/correo";
import { metadatosPagina } from "@/lib/metadatos";

export const generateMetadata = () => metadatosPagina("contact", "/contact");

export default async function Contacto() {
  const t = await getTranslations("contact");
  const tm = await getTranslations("meta.contact");
  const tp = await getTranslations("pending");
  const perfil = obtenerPerfil();
  const { email, github, linkedin } = perfil.contacto;
  const sinProtocolo = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

  const filas: { etiqueta: string; valor: React.ReactNode }[] = [
    {
      etiqueta: t("email"),
      valor: email ? (
        <CorreoOculto codigo={ocultar(email)} mostrar={t("showEmail")} className="text-base hover:text-acento" />
      ) : (
        <Pendiente>{tp("field")}</Pendiente>
      ),
    },
    {
      etiqueta: t("github"),
      valor: github ? (
        <a href={github} target="_blank" rel="me noopener" className="inline-flex min-h-11 items-center text-base hover:text-acento">
          {sinProtocolo(github)}
        </a>
      ) : (
        <Pendiente>{tp("field")}</Pendiente>
      ),
    },
    {
      etiqueta: t("linkedin"),
      valor: linkedin ? (
        <a href={linkedin} target="_blank" rel="me noopener" className="inline-flex min-h-11 items-center text-base hover:text-acento">
          {sinProtocolo(linkedin)}
        </a>
      ) : (
        <Pendiente>{tp("field")}</Pendiente>
      ),
    },
    { etiqueta: t("cv"), valor: <EnlaceCV className="text-base" /> },
    { etiqueta: t("location"), valor: <span className="text-base">{perfil.ubicacion}</span> },
  ];

  return (
    <div className="contenedor grid gap-10 py-14 md:py-18 lg:grid-cols-[5fr_6fr] lg:gap-18">
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-5">
          <h1 className="text-[44px] font-semibold tracking-[-0.03em] sm:text-6xl">{tm("title")}</h1>
          <p className="text-lg leading-relaxed text-tenue sm:text-xl">{t("intro")}</p>
        </header>
        {email && <FormularioContacto codigo={ocultar(email)} />}
      </div>
      <dl>
        {filas.map(({ etiqueta, valor }) => (
          <div key={etiqueta} className="flex flex-col gap-1.5 border-b border-linea py-4">
            <dt className="font-mono text-xs text-tenue">{etiqueta}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
