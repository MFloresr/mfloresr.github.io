/**
 * El correo no se escribe en claro en las páginas para no regalárselo a los robots de spam:
 * viaja codificado y se descodifica en el navegador. Las páginas legales sí lo muestran (lo exige la ley).
 */
export const ocultar = (email: string) => btoa(email);
export const revelar = (codigo: string) => atob(codigo);
