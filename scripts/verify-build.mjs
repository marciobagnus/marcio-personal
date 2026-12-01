import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (path) => readFileSync(`.next/server/app/${path}.html`, "utf8");
const home = read("index");
assert.match(home, /<html[^>]*lang="es-AR"/);
assert.ok(home.includes('aria-label="ES — Español" aria-pressed="true"'));
assert.ok(home.includes('aria-label="EN — English" aria-pressed="false"'));
assert.ok(home.includes("La tecnología"));
assert.ok(home.includes("Software que conecta"));
assert.ok(home.includes("Ciudadanía italiana"));
assert.ok(home.includes("Práctica Profesional Supervisada"));
assert.ok(home.includes("Septiembre de 2026"));
assert.ok(!home.includes("Proyecto freelance"));
assert.ok(home.includes("Formación universitaria en curso"));
assert.ok(
  !home.includes("Industrial Traceability &amp; AI Quality Inspection System"),
);
for (const id of [
  "contenido",
  "inicio",
  "sobre-mi",
  "competencias",
  "proyectos",
  "recorrido",
  "formacion",
  "lado-b",
  "contacto",
])
  assert.ok(home.includes(`id="${id}"`), `Missing anchor: ${id}`);
assert.equal((home.match(/<h1[ >]/g) ?? []).length, 1);
assert.ok(home.includes("application/ld+json"));
assert.ok(home.includes("mailto:marciobagnus@gmail.com"));
assert.ok(
  home.includes('href="https://github.com/marciobagnus/bagnus-platform"'),
);
assert.ok(home.includes('href="https://github.com/marciobagnus/quasar"'));
const projectSlugs = [
  "bagnus-platform",
  "esp32-iot-web-server",
  "cinematica-robotica",
  "quasar",
  "loomarq",
];
const cardLinks = [
  ...home.matchAll(/<a\b[^>]*class="project-image-link"[^>]*>/g),
].map((match) => match[0].match(/href="\/proyectos\/([^"/]+)"/)[1]);
assert.deepEqual(cardLinks, projectSlugs);
const homeIds = new Set(
  [...home.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
);
for (const match of home.matchAll(/href="(?:\/)?#([^"]+)"/g))
  assert.ok(homeIds.has(match[1]), `Broken home anchor: ${match[1]}`);
for (const slug of [
  "bagnus-platform",
  "loomarq",
  "quasar",
  "esp32-iot-web-server",
  "cinematica-robotica",
]) {
  const page = read(`proyectos/${slug}`);
  assert.match(page, /<html[^>]*lang="es-AR"/);
  assert.equal((page.match(/<h1[ >]/g) ?? []).length, 1);
  assert.ok(page.includes("El problema"));
  assert.ok(page.includes("Objetivos y requerimientos"));
  assert.ok(page.includes("Testing y validación"));
  assert.ok(page.includes("Estado actual"));
  assert.ok(page.includes('name="description"'));
  const summary = page.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.ok(
    page.includes(`<meta name="twitter:description" content="${summary}"`),
  );
  if (slug === "bagnus-platform" || slug === "quasar") {
    assert.ok(page.includes(`href="https://github.com/marciobagnus/${slug}"`));
    assert.ok(!page.includes("El código de este proyecto es privado"));
  }
}
assert.ok(read("privacidad").includes("Preferencias de métricas"));
assert.match(read("privacidad"), /<html[^>]*lang="es-AR"/);
assert.ok(read("_not-found").includes("todavía no existe."));
assert.ok(!home.includes('src="https://www.googletagmanager.com'));
assert.ok(!home.includes("fonts.googleapis.com"));
console.log(
  "HTML smoke checks passed: Spanish SSR, strategic content, project order, anchors, metadata/social cards, five case studies, privacy/404, public repositories, local fonts and default analytics state.",
);
