import { getTranslations } from "next-intl/server";
import EnlaceCV from "@/components/EnlaceCV";
import Pendiente from "@/components/Pendiente";
import CopiarCorreo from "@/components/contacto/CopiarCorreo";
import CorreoOculto from "@/components/contacto/CorreoOculto";
import FormularioContacto from "@/components/contacto/FormularioContacto";
import WhatsApp from "@/components/contacto/WhatsApp";
import { obtenerPerfil } from "@/lib/contenido/leer";
import { ocultar } from "@/lib/correo";
import { metadatosPagina } from "@/lib/metadatos";

export const generateMetadata = () => metadatosPagina("contact", "/contact");

export default async function Contacto() {
  const t = await getTranslations("contact");
  const tp = await getTranslations("pending");
  const perfil = obtenerPerfil();
  const { email, github, linkedin, whatsapp } = perfil.contacto;
  const enlace = "inline-flex min-h-11 items-center text-base underline-offset-4 hover:text-acento hover:underline";

  const externo = (url: string | null | undefined, nombre: string) =>
    url ? (
      <a href={url} target="_blank" rel="me noopener" className={enlace}>
        {nombre}
      </a>
    ) : (
      <Pendiente>{tp("field")}</Pendiente>
    );

  return (
    <div className="contenedor flex flex-col gap-10 py-14 md:py-18">
      <header className="flex max-w-3xl flex-col gap-4">
        <p className="text-left text-[15px] font-semibold text-acento">{t("kicker")}</p>
        <h1 className="text-[44px] font-semibold tracking-[-0.03em] sm:text-6xl">{t("heading")}</h1>
        <p className="text-left text-lg leading-relaxed text-tenue sm:text-xl">{t("intro")}</p>
      </header>

      <div className="grid items-start gap-10 lg:grid-cols-[5fr_6fr] lg:gap-18">
        <section aria-labelledby="t-directo" className="flex flex-col gap-2">
          <h2 id="t-directo" className="text-xl font-bold">
            {t("direct")}
          </h2>
          <dl>
            <div className="flex flex-col gap-1.5 border-b border-linea py-4">
              <dt className="font-mono text-xs text-tenue">{t("email")}</dt>
              <dd className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {email ? (
                  <>
                    <CorreoOculto codigo={ocultar(email)} mostrar={t("showEmail")} className="text-base hover:text-acento" />
                    <CopiarCorreo
                      codigo={ocultar(email)}
                      textos={{ copiar: t("copyEmail"), copiado: t("copied") }}
                      className="inline-flex min-h-11 items-center rounded-[10px] border border-borde-control px-4 text-[15px] font-medium hover:border-texto"
                    />
                  </>
                ) : (
                  <Pendiente>{tp("field")}</Pendiente>
                )}
              </dd>
            </div>
            {whatsapp && (
              <div className="flex flex-col gap-1.5 border-b border-linea py-4">
                <dt className="font-mono text-xs text-tenue">{t("whatsapp")}</dt>
                <dd>
                  <WhatsApp
                    codigo={ocultar(whatsapp)}
                    mensaje={t("whatsappMessage")}
                    textos={{ boton: t("whatsappButton"), nuevaPestana: t("whatsappNewTab") }}
                    className="inline-flex min-h-11 items-center rounded-[10px] border border-borde-control px-4 text-[15px] font-medium hover:border-texto"
                  />
                </dd>
              </div>
            )}
            <div className="flex flex-col gap-1.5 border-b border-linea py-4">
              <dt className="font-mono text-xs text-tenue">{t("profiles")}</dt>
              <dd className="flex flex-wrap items-center gap-x-6">
                {externo(linkedin, "LinkedIn")}
                {externo(github, "GitHub")}
              </dd>
            </div>
            <div className="flex flex-col gap-1.5 border-b border-linea py-4">
              <dt className="font-mono text-xs text-tenue">{t("cv")}</dt>
              <dd>
                <EnlaceCV className="text-base" />
              </dd>
            </div>
            <div className="flex flex-col gap-1.5 border-b border-linea py-4">
              <dt className="font-mono text-xs text-tenue">{t("location")}</dt>
              <dd className="text-left text-base leading-relaxed">{t("locationNote")}</dd>
            </div>
          </dl>
        </section>
        {email && <FormularioContacto codigo={ocultar(email)} />}
      </div>
    </div>
  );
}
