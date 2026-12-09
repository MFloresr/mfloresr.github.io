import { Link } from "@/i18n/navigation";
import { Externo, Flecha } from "./Iconos";

type Props = {
  href: string;
  children: React.ReactNode;
  variante?: "primario" | "secundario" | "terciario";
  /** Enlace a otro sitio: se abre en otra pestaña y muestra el icono. */
  externo?: boolean;
  flecha?: boolean;
  className?: string;
};

const estilos = {
  primario: "border-acento bg-acento font-semibold text-sobre-acento hover:border-acento-hover hover:bg-acento-hover",
  secundario: "border-borde-fuerte bg-superficie font-medium text-texto hover:bg-chip",
  // Sin fondo ni borde: solo texto secundario; el icono y el texto pasan al acento al pasar el ratón
  terciario: "border-transparent px-2 font-medium text-tenue hover:text-acento",
};

/** Botón-enlace. Internos con Link (mantiene el idioma); externos y mailto con <a>. */
export default function Boton({ href, children, variante = "primario", externo, flecha, className = "" }: Props) {
  const clases = `inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border px-5 text-[15px] transition ${estilos[variante]} ${className}`;
  const contenido = (
    <>
      {children}
      {flecha && <Flecha />}
      {externo && <Externo />}
    </>
  );
  if (externo || href.startsWith("mailto:")) {
    return (
      <a href={href} className={clases} {...(externo && { target: "_blank", rel: "noopener" })}>
        {contenido}
      </a>
    );
  }
  return (
    <Link href={href} className={clases}>
      {contenido}
    </Link>
  );
}
