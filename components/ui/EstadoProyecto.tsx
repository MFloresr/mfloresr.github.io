/**
 * Estado de un proyecto. Solo «En producción» se marca con el verde de estado (insignia con punto);
 * el resto es texto normal.
 */
export default function EstadoProyecto({ clave, texto }: { clave: string; texto: string }) {
  if (clave !== "produccion") return <>{texto}</>;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-vivo-suave px-2.5 py-0.5 text-xs font-semibold text-vivo">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-vivo" />
      {texto}
    </span>
  );
}
