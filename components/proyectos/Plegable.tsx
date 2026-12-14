"use client";

/**
 * Sección larga de la ficha que se abre al pulsar su título.
 * Todas comparten `name`: al abrir una, el navegador cierra la anterior.
 */
export default function Plegable({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <details
      name="ficha-tecnica"
      className="group scroll-mt-3 border-b border-linea"
      onToggle={(e) => {
        // Si la sección cerrada estaba encima, el título pulsado se va por arriba: se vuelve a él
        const seccion = e.currentTarget;
        if (seccion.open && seccion.getBoundingClientRect().top < 0) seccion.scrollIntoView({ block: "start", behavior: "instant" });
      }}
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-2 [&::-webkit-details-marker]:hidden">
        <h2 className="text-[22px] font-semibold tracking-tight sm:text-[26px]">{titulo}</h2>
        <span aria-hidden="true" className="grid size-8 flex-none place-items-center rounded-full border-2 border-borde-control transition-transform group-open:rotate-45 group-open:border-cable">
          +
        </span>
      </summary>
      <div className="pt-2 pb-6">{children}</div>
    </details>
  );
}
