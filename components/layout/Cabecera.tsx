import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { obtenerPerfil } from "@/lib/contenido/leer";
import BotonInstalar from "./BotonInstalar";
import BotonTema from "./BotonTema";
import { BotonPaleta } from "./Paleta";
import EnlacesNav from "./EnlacesNav";
import MenuMovil from "./MenuMovil";
import SelectorIdioma from "./SelectorIdioma";

export default async function Cabecera() {
  const t = await getTranslations("nav");
  const tPaleta = await getTranslations("palette");
  const perfil = obtenerPerfil();

  return (
    <header className="sticky top-0 z-40 border-b border-cable/40 bg-barra text-sobre-barra shadow-[0_6px_28px_-10px_var(--brillo)]">
      <div className="contenedor flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2 md:min-h-19">
        <Link href="/" className="flex min-h-11 items-center gap-3">
          <Image src="/marca-m.png" alt="" width={40} height={40} priority className="size-10 shrink-0 rounded-lg" />
          <span className="flex flex-col justify-center gap-0.5">
          <span className="font-display text-sm font-bold tracking-wide whitespace-nowrap sm:text-base">{perfil.nombre}</span>
          <span className="hidden items-center gap-2 text-xs sm:flex">
            <span className="opacity-80">{t("badge")}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(34,197,94,0.14)] px-2 py-0.5 font-semibold text-[#22c55e]">
              <span aria-hidden="true" className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22c55e] opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-[#22c55e]" />
              </span>
              {t("available")}
            </span>
          </span>
          </span>
        </Link>

        <nav aria-label={t("label")} className="hidden xl:block">
          <EnlacesNav />
        </nav>

        <div className="flex items-center gap-0.5">
          <BotonInstalar />
          <BotonPaleta etiqueta={tPaleta("open")} />
          <div className="hidden sm:block">
            <SelectorIdioma />
          </div>
          <BotonTema />
          <MenuMovil>
            <nav aria-label={t("label")}>
              <EnlacesNav vertical />
            </nav>
            <div className="pt-3 sm:hidden">
              <SelectorIdioma />
            </div>
          </MenuMovil>
        </div>
      </div>
    </header>
  );
}
