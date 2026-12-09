/**
 * Marco minimalista de navegador para las capturas de proyectos: barra de 28 px con tres puntos.
 * Unifica capturas de paletas muy distintas. El contenido ocupa el resto de la altura.
 */
export default function MarcoNavegador({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-xl border border-linea bg-chip ${className}`}>
      <div aria-hidden="true" className="flex h-7 shrink-0 items-center gap-1.5 border-b border-linea bg-chip px-3">
        <i className="size-2 rounded-full bg-borde-fuerte" />
        <i className="size-2 rounded-full bg-borde-fuerte" />
        <i className="size-2 rounded-full bg-borde-fuerte" />
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}
