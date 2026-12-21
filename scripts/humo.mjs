// Pruebas de humo contra una web ya arrancada: `npm start` y después `npm run humo`.
// Otra dirección: BASE=https://mfloresr.com npm run humo
import assert from "node:assert/strict";
import { test } from "node:test";

const BASE = process.env.BASE ?? "http://localhost:3000";
const pedir = (ruta, opciones) => fetch(BASE + ruta, { redirect: "manual", ...opciones });
const html = async (ruta) => (await pedir(ruta)).text();

test("las páginas principales responden y tienen título", async () => {
  for (const ruta of ["/es", "/en", "/es/ai", "/es/projects", "/es/contact", "/en/blog"]) {
    const res = await pedir(ruta);
    assert.equal(res.status, 200, ruta);
    assert.match(await res.text(), /<title>[^<]+<\/title>/, ruta);
  }
});

test("las redirecciones antiguas siguen funcionando", async () => {
  for (const [desde, hasta] of [["/es/ask", "/es/ai"], ["/ca/about", "/es/about"], ["/feed.xml", "/es/blog/rss.xml"]]) {
    const res = await pedir(desde);
    assert.equal(res.status, 308, desde);
    assert.equal(res.headers.get("location"), hasta, desde);
  }
});

test("van las cabeceras de seguridad y la cookie es segura", async () => {
  const { headers } = await pedir("/es");
  for (const nombre of ["content-security-policy", "x-frame-options", "x-content-type-options", "referrer-policy", "permissions-policy", "strict-transport-security"]) {
    assert.ok(headers.get(nombre), nombre);
  }
  assert.match(headers.get("set-cookie") ?? "", /Secure/i);
});

test("la página 404 tiene título", async () => {
  const res = await pedir("/es/no-existe");
  assert.equal(res.status, 404);
  // Next envía el 404 como datos que pinta el navegador: se comprueba que el título viaja en ellos
  assert.match(await res.text(), /Página no encontrada · Mario Flores/);
});

test("el correo no aparece en claro fuera de las páginas legales", async () => {
  for (const ruta of ["/es", "/es/about", "/es/contact", "/es/ai", "/es/technologies"]) {
    assert.doesNotMatch(await html(ruta), /[\w.+-]+@(gmail|mfloresr)\.com/, ruta);
  }
});

test("el teléfono del WhatsApp no aparece en claro y el botón existe en contacto", async () => {
  // Número sin espacios o con ellos (699 490 441), con o sin prefijo
  const telefono = /\+?34[\s.-]?6\d{2}[\s.-]?\d{3}[\s.-]?\d{3}|\b6\d{2}[\s.-]\d{3}[\s.-]\d{3}\b/;
  for (const ruta of ["/es", "/en", "/es/about", "/es/contact", "/en/contact", "/es/ai", "/es/technologies", "/es/projects"]) {
    assert.doesNotMatch(await html(ruta), telefono, ruta);
  }
  assert.match(await html("/es/contact"), /Escribir por WhatsApp/);
  assert.match(await html("/en/contact"), /Message on WhatsApp/);
});

test("el RSS, el sitemap y security.txt están publicados", async () => {
  for (const ruta of ["/es/blog/rss.xml", "/en/blog/rss.xml", "/sitemap.xml", "/.well-known/security.txt"]) {
    assert.equal((await pedir(ruta)).status, 200, ruta);
  }
});

test("las imágenes para compartir existen", async () => {
  const mapa = await html("/sitemap.xml");
  const rutas = [...mapa.matchAll(/<loc>https?:\/\/[^/]+(\/es[^<]*)<\/loc>/g)].map((m) => m[1]);
  for (const ruta of rutas) {
    const imagen = (await html(ruta)).match(/property="og:image" content="https?:\/\/[^/]+([^"]+)"/)?.[1];
    if (imagen) assert.equal((await pedir(imagen)).status, 200, `${ruta} → ${imagen}`);
  }
});

test("las API rechazan peticiones de otro origen", async () => {
  for (const ruta of ["/api/contacto", "/api/ia/encaje", "/api/ia/pregunta"]) {
    const res = await pedir(ruta, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
    assert.equal(res.status, 403, ruta);
  }
});
