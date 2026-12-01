# Marcio Bagnus · Ingeniería con mirada humana

Sitio personal en español e inglés, construido con **Next.js 16.4.6, React 19.3.1 y TypeScript**. Preparado para desplegar en Vercel. El posicionamiento conecta ingeniería de software, software industrial e inteligencia artificial aplicada, con una base backend consolidada y formación en IA explícitamente en curso.

## Ejecutar

Node.js **22.13 o superior**. Dependencias y fuentes están fijadas en `package-lock.json`.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Abrir `http://localhost:4173`. Para otro puerto: `npm run dev -- --port 3000`.

```bash
npm run typecheck
npm test
npm run build
npm start
```

`npm start` sirve el build en el puerto 4173. En Vercel no hace falta modificar el comando de inicio: usá el preset Next.js. El servidor de desarrollo acepta los argumentos estándar de la infraestructura de preview sin cambiar el framework de producción.

## Qué incluye

- Home responsive: presentación, sobre mí, competencias y dirección profesional, proyectos, experiencia, formación, Lado B y contacto.
- Filtros de proyectos y siete casos con URL propia, generados estáticamente. La categoría «IA académica» distingue los trabajos de formación de la experiencia profesional.
- GitHub y LinkedIn reales; contacto por email y botón para copiarlo.
- Proyectos en orden editorial: Bagnus Platform, ESP32 · Monitoreo y control, Simulación de un brazo robótico, Quasar, LOOMARQ, Computer Vision & Optical Metrology e Intelligent Ticket Classification. Los cinco slugs existentes se conservan.
- Quasar: challenge técnico en Go para la postulación a Mercado Libre, con reconstrucción de mensajes y ubicación por trilateración.
- Arte vectorial/CSS propio. Las ilustraciones de proyectos son conceptuales; no se presentan como capturas reales.
- Tipografía local por Fontsource; no hay llamadas a Google Fonts desde los visitantes.
- Navegación por teclado, enlace para saltar al contenido, focos visibles y movimiento reducido.
- SEO, capa de analítica tipada, consentimiento, política de privacidad y generador CLI de campañas.

## Arquitectura

```text
src/
  app/                  # Rutas, metadata, sitemap, robots y tarjetas sociales
    proyectos/[slug]/   # Casos estáticos con generateStaticParams
    privacidad/
  components/           # UI e interacciones pequeñas
    language-provider.tsx # Preferencia compartida, lang y posición de lectura
    language-switch.tsx # Selector ES/EN accesible en el encabezado
  content/              # Perfil, experiencia, curiosidades y curaduría de proyectos
    i18n/               # Diccionarios es/en tipados y combinación con datos comunes
  lib/
    site.ts             # Dominio canónico y política de indexación
    metadata.ts         # Títulos y descripciones por ruta y preferencia ES/EN
    analytics/
      core.ts           # Contratos de eventos y saneamiento puro
      client.ts         # Adaptadores para GA4/Vercel y atribución de sesión
scripts/
  campaign.mjs          # Generación de URLs etiquetadas
  dev.mjs               # Entrada de desarrollo compatible con preview
  verify-build.mjs      # Smoke test del HTML generado (sin navegador)
tests/
  analytics.test.ts     # Guardas sobre atribución y parámetros sensibles
  language.test.ts      # Preferencias, traducciones y conservación de datos comunes
```

Las rutas, metadatos iniciales y datos estructurados siguen en Server Components. Las vistas compartidas de portada, proyectos, privacidad y 404 consumen la preferencia mediante componentes cliente, que también generan HTML inicial en español durante el build. No hay base de datos ni dependencia de GitHub en runtime: un cambio en la visibilidad de un repo no rompe el sitio. Para sumar proyectos, editá los datos comunes en `src/content/projects.ts` y sus textos en ambos diccionarios de `src/content/i18n/`; para modificar fechas, empresas o contacto, usá `src/content/profile.ts` y las etiquetas de fecha en ambos idiomas.

## Criterio editorial y evidencia

Se reutilizan HomeContent, Navigation, Projects, ProjectContent, ProjectArt y LanguageProvider. Competencias y formación son secciones del componente existente, con bordes, espaciado, colores y tipografías de la identidad original. Lado B conserva sus seis historias y reduce el tamaño de sus ilustraciones. No se agregan librerías, imágenes de stock ni capturas simuladas.

- La experiencia consolidada en backend, arquitectura e integración es la base del perfil. La IA se presenta como carrera en curso; Industry 4.0, como dirección de especialización. Los intereses no se convierten en competencias profesionales acreditadas.
- La cronología usa los datos proporcionados por el titular. Máquinas Bagnus corresponde a la PPS de septiembre a noviembre de 2026. Se diferencian Ingeniería graduada y Licenciatura en IA en curso, sin inventar fechas académicas.
- [Bagnus Platform](https://github.com/marciobagnus/bagnus-platform/blob/main/README.md) documenta la PPS, el piloto, el monolito modular, las tecnologías y los módulos. Su [documentación del flujo](https://github.com/marciobagnus/bagnus-platform/blob/main/docs/SIMPLIFIED_REPAIR_WORKFLOW.md) sustenta las decisiones de trazabilidad y las pruebas. La demo enlazada requiere login; no se publican credenciales.
- [ESP32](https://github.com/marciobagnus/esp32-iot-web-server/blob/main/README.md) explicita la recuperación del trabajo académico de 2024, la validación en hardware pendiente y el conflicto del GPIO 23.
- [Robótica](https://github.com/marciobagnus/proyecto_robotica/blob/main/README.md) documenta Octave, cinemática y trayectorias. No se atribuyen pruebas en un robot físico ni una suite automatizada.
- [Quasar](https://github.com/marciobagnus/quasar/blob/main/README.md) sustenta Go, la API REST, los algoritmos y la organización por capas. El despliegue histórico y los tests pendientes se explicitan; no se enlaza Heroku como demo actual.
- LOOMARQ mantiene sus enlaces reales y se presenta como iniciativa emprendedora exploratoria. El conector de GitHub no permitió leer su README (404), aunque el enlace público y el sitio respondieron por HTTP. No se agregan afirmaciones sobre su stack o resultados.

Cada caso usa el mismo componente y contenido `caseStudy` en ambos diccionarios. Las secciones técnicas adicionales se renderizan solo cuando hay información: LOOMARQ no recibe arquitectura inventada. Para incorporar un futuro proyecto basta con agregar sus datos y textos cuando exista una implementación verificable. El proyecto industrial planificado no tiene registro, ruta ni caso público.

Pendientes de contenido: incorporar un CV actualizado dentro del repositorio si se desea ofrecer su descarga; documentar arquitectura y validación de LOOMARQ cuando estén disponibles; añadir demostraciones reales de ESP32 y robótica después de validarlas. No hay enlaces a CV inexistentes ni métricas de impacto inventadas.

La validación detectó avisos de seguridad en Next.js 16.4.2. Se actualizó únicamente el parche del framework a 16.4.6 y su lockfile, sin cambiar React, TypeScript ni agregar dependencias. Los [avisos oficiales](https://github.com/vercel/next.js/security/advisories/GHSA-7qx7-33qx-rqx2) incluyen versiones corregidas. No se modifica la configuración de despliegue en Vercel ni la política de canonical/indexación.

Archivos afectados:

- Contenidos: `src/content/profile.ts`, `src/content/projects.ts`, `src/content/i18n/es.ts` y `src/content/i18n/en.ts`.
- Interfaz reutilizada: `src/components/home-content.tsx`, `navigation.tsx`, `project-content.tsx`, `language-provider.tsx` y `src/app/globals.css`.
- SEO: `src/app/layout.tsx`, `opengraph-image.tsx`, `privacidad/page.tsx`, `proyectos/[slug]/page.tsx` y `src/lib/site.ts`. El único módulo nuevo de aplicación es `src/lib/metadata.ts`.
- Validación y mantenimiento: `tests/language.test.ts`, `scripts/verify-build.mjs`, `package.json`, `package-lock.json` y este README.

Validación de la refactorización de posicionamiento (anterior a la ampliación académica):

- `npm test`: 10 pruebas aprobadas, incluidas las guardas de traducción, identificadores de proyectos y metadatos por idioma/ruta.
- `npm run typecheck`, `npm run build` y `npm run verify:build`: correctos. Las cinco rutas de casos se generan estáticamente y sus enlaces internos se conservan.
- Prettier: todos los archivos de esta revisión cumplen el formato. El chequeo del repositorio completo detectó 13 archivos preexistentes sin formato; no se reformatearon archivos ajenos al cambio. No hay script de ESLint configurado.
- Chrome headless sobre el build de producción: 27 comprobaciones aprobadas. Portada ES/EN en 320, 390, 768, 1024, 1280 y 1440 px sin desbordes horizontales; menú mediante teclado, ancla de competencias, filtros conservados al cambiar idioma, portapapeles real, cinco casos en ambos idiomas, enlaces al siguiente proyecto, navegación cliente a privacidad, 404 y metadatos coherentes. Sin errores de consola o excepciones de JavaScript registrados.
- Verificación HTTP: home, privacidad, cinco casos, robots y sitemap responden 200; una ruta inexistente responde 404. La imagen Open Graph responde PNG y fue revisada visualmente. GitHub, LinkedIn, LOOMARQ y el piloto responden por HTTP; el piloto redirige al login. Esto no certifica funciones internas de servicios externos.
- `npm audit --omit=dev`: 0 vulnerabilidades. `git diff --check`: sin errores de espacios.

La prueba de navegador detectó una actualización tardía del título por Next.js después de hidratar. La preferencia de idioma ahora reconcilia los valores del head cuando cambian y desconecta su observador al cambiar de ruta o desmontarse. No modifica canonical, robots ni scripts. Las capturas y el informe de la sesión están en `.next/portfolio-qa/` (temporales; un nuevo build puede eliminarlos). El navegador y servidor de prueba se cierran al finalizar; no se realizaron commits, pushes ni despliegues.

## Ampliación: proyectos académicos de IA

La categoría «IA académica» / «Academic AI» reúne dos trabajos prácticos integradores **grupales** de 2026, de la Licenciatura en Inteligencia Artificial de UTN-FRC. No se modifican las experiencias laborales ni el estado «en curso» de la carrera. Las herramientas nuevas se incorporan exclusivamente al área de formación académica de las competencias.

- `/proyectos/computer-vision-metrology`: Fiji / ImageJ, procesamiento y segmentación de imágenes y medición geométrica. Los 12 objetos, la circularidad media de 0,905 y la imagen de 1200 × 1600 px se presentan como resultados documentados de una sola imagen estática. Se distinguen píxeles, px² y circularidad adimensional, sin atribuir calibración física ni una implementación en Python u OpenCV. La inspección industrial se presenta como aplicación potencial.
- `/proyectos/nlp-ticket-classification`: corpus de 1.000 registros, lematización, TF-IDF, SBERT, Naive Bayes, regresión logística, balanceo y evaluación con Orange Data Mining, Voyant Tools y AntConc. Se explicitan duplicados y posible fuga de información. No se publican porcentajes de acierto como desempeño generalizable.

La fuente de estos contenidos es el resumen aportado por el titular para esta tarea. No hay notebooks, datasets ni capturas originales de estos trabajos en el repositorio del portfolio; no se reejecutaron ni verificaron independientemente los experimentos. No se publican nombres de compañeros, legajos, documentos de la cátedra ni material privado.

Se reutilizan Projects, ProjectContent, ProjectArt, la generación estática de rutas, el sitemap y los metadatos por idioma. El componente nuevo `ProjectPipeline` muestra un diagrama HTML/CSS del procesamiento de visión a partir de datos traducidos. Sus etapas tienen orden semántico, texto seleccionable y diseño responsive. El diagrama y las nuevas ilustraciones SVG se identifican como conceptuales; no simulan capturas ni resultados de laboratorio. No se agregan dependencias ni recursos multimedia externos.

Disponibilidad de repositorios comprobada el **1 de diciembre de 2026**: tanto el conector como la API pública de GitHub devolvieron 404 para `computer-vision-metrology`, `nlp-ticket-classification`, `deep-learning-image-classification` e `industrial-traceability-ai`. Por eso no se generan enlaces GitHub para esos nombres. La ausencia de un enlace público no se presenta como prueba de que el código sea privado. Para agregar un enlace en el futuro, verificar que el repositorio sea público, accesible y corresponda al trabajo antes de completar `github` en los datos comunes.

Preparación futura, sin entradas ni rutas públicas:

1. **Deep Learning & Image Classification:** recuperar los notebooks originales y revisar autoría y permisos; verificar datasets, preprocesamiento, particiones, modelos entrenados, métricas y límites del experimento. Python, Keras, PyTorch, CNN, MobileNetV2 o ResNet18 son posibilidades por verificar, no competencias ni resultados publicados. Incorporar el caso solo después de esa revisión, reutilizando el formato `caseStudy`.
2. **Industrial Traceability & AI Quality Inspection System:** conservarlo como proyecto planificado; incorporarlo únicamente cuando exista una implementación documentada. No se crea un caso vacío ni un repositorio ficticio.

Archivos de esta ampliación: `src/content/projects.ts`, `src/content/i18n/es.ts`, `src/content/i18n/en.ts`, `src/components/projects.tsx`, `src/components/project-content.tsx`, `src/components/project-art.tsx`, el nuevo `src/components/project-pipeline.tsx`, `src/app/globals.css`, `scripts/verify-build.mjs`, `tests/language.test.ts` y este README. El cambio local preexistente en `next-env.d.ts` se conserva.

Validación de la ampliación académica:

- `npm test`: **11 aprobadas**. Incluye coherencia ES/EN, conservación de identificadores y tecnologías, metadatos por ruta, las dos entradas académicas y exclusión de los proyectos futuros.
- `npm run typecheck`, `npm run build` y `npm run verify:build`: correctos. Se generan siete casos estáticos y se comprueban autoría grupal, año, unidades, resultados acotados, limitaciones de NLP, diagrama y ausencia de enlaces a repositorios no disponibles.
- **44 comprobaciones en Chrome** sobre el build: filtro académico mediante teclado, dos tarjetas al filtrar, autoría y filtro conservados al cambiar idioma, siete casos en ES/EN, diagrama de seis etapas reconocido como lista en el árbol de accesibilidad, canonical y tarjetas sociales, navegación entre casos, privacidad y 404. Portada y nuevas páginas sin desbordes horizontales a 320, 390, 768, 1024, 1280 y 1440 px. Sin errores de JavaScript o de consola registrados.
- **12 comprobaciones HTTP** del recorrido existente y nuevo: home, privacidad, siete casos, robots y sitemap responden 200; la ruta inexistente responde 404. Además, las dos rutas futuras responden 404 y el sitemap incluye los siete casos y excluye los futuros.
- Prettier sobre todos los archivos modificados y nuevos, y `git diff --check`: correctos. El repositorio sigue sin script de ESLint; no se agrega una herramienta para esta ampliación.

Para comprobar canonical y sitemap se compiló localmente con `NEXT_PUBLIC_SITE_URL=https://marcio-bagnus.vercel.app` solo en el entorno del comando. No se modifican archivos `.env` ni configuraciones de publicación. Las capturas y el informe de navegador están en `.next/academic-ai-qa/` y pueden eliminarse con un nuevo build. La implementación queda en la rama local `feat/academic-ai-projects`, sin commits, pushes ni despliegues de esta ampliación.

## Idiomas

El selector ES/EN es un grupo de botones con `aria-pressed`, etiquetas en sus respectivos idiomas, foco visible y anuncio del idioma activo. Funciona con Tab, Enter y Espacio, también con el menú móvil abierto. Ambas versiones usan la misma implementación; no hay rutas `/en` ni parámetros de idioma. Al cambiar de idioma también se actualizan el título, la descripción, Open Graph y Twitter en el navegador según la ruta actual. El HTML estático y las tarjetas sociales generadas siguen teniendo al español como fuente SEO; el inglés no tiene URLs indexables propias ni una tarjeta social separada. No se declara `hreflang` hacia páginas inexistentes.

`es.ts` define la estructura de los textos y `en.ts` debe cumplir el mismo tipo. Los slugs, categorías internas, fechas, empresas, tecnologías y URLs se mantienen en los archivos comunes; solo los campos editoriales y las etiquetas se traducen. Los nombres propios de empresas y proyectos se conservan; los títulos descriptivos se adaptan. El lema se adapta como **“Engineering with heart”**, una forma natural de expresar la sensibilidad humana de la ingeniería.

El servidor y la primera renderización del cliente usan español. Después de hidratar se lee `mb:language:v1` de localStorage y se actualiza `document.documentElement.lang` a `es-AR` o `en`. Esta preferencia no depende de `mb:analytics-consent:v1`. Si el almacenamiento falla, el estado sigue funcionando durante la navegación cliente; una recarga completa vuelve al español si no pudo guardarse. Una preferencia guardada puede causar una breve presentación inicial en español, necesaria para conservar el HTML inicial solicitado sin cookies ni scripts previos a la hidratación.

Cambiar el idioma no toca la ruta, la consulta ni el fragmento, no remonta las páginas ni reinicia los filtros, y procura mantener el elemento visible en su posición de lectura. Los enlaces conservan sus destinos originales y los eventos de métricas mantienen sus nombres y propiedades.

Para crecer: agregar artículos en rutas estáticas y metadata propia; un CMS puede reemplazar la capa de contenido sin reescribir la UI. Si más adelante agregás formularios, implementá validación, protección de abuso y almacenamiento en el servidor, y medí la confirmación real de envío con un evento propio. Un clic en email **no** equivale a un contacto recibido.

## Desplegar en Vercel

1. Subí este directorio a un repositorio tuyo y elegí **Add New Project → Import Git Repository** en Vercel.
2. Preset **Next.js**, Node 22 o superior, instalación `npm ci`, build `npm run build`. Root directory: el directorio con este `package.json`.
3. Configurá `NEXT_PUBLIC_SITE_URL` con el origen final, por ejemplo `https://tu-dominio.com`. Usá el dominio elegido, sin un path. No se inventa un dominio personal en el código.
4. Configurá las métricas que decidas usar (sección siguiente). Las variables `NEXT_PUBLIC_*` quedan incorporadas al build: **redeploy obligatorio** cuando cambien.
5. Publicá y revisá `/robots.txt`, `/sitemap.xml`, `/opengraph-image` y las URLs de proyectos.
6. Agregá el dominio a Google Search Console, verificá la propiedad y enviá `https://tu-dominio.com/sitemap.xml`.

Sin dominio canónico válido el sitio genera `noindex`, bloquea robots y devuelve sitemap vacío. Con `VERCEL_ENV=preview` también se mantiene `noindex`, aunque exista un dominio configurado. En producción se habilita la indexación. Para un deployment local con `npm start`, `NODE_ENV=production` más un dominio válido habilita la indexación.

## SEO implementado

Título y descripción por ruta, canonical, Open Graph, Twitter card, imagen social generada con `next/og`, iconos, `Person` en JSON-LD, `lang=es-AR`, HTML semántico, sitemap y robots. Las páginas de caso tienen contenido y metadatos propios. Esto prepara el sitio para ser rastreado; no garantiza posiciones en búsquedas.

Variable de verificación opcional: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Si verificás la propiedad de dominio por DNS, no la necesitás.

## Métricas: dónde ver los datos

No hay un dashboard público ni un contador local que simule visitas. Los informes viven en tus cuentas de Vercel, Google Analytics y Search Console. **Las integraciones están implementadas, pero no hay cuentas conectadas ni IDs inventados**.

| Pregunta                                              | Herramienta                                                        |
| ----------------------------------------------------- | ------------------------------------------------------------------ |
| ¿Cuántas visitas y qué páginas?                       | Vercel Web Analytics o GA4                                         |
| ¿Cómo llegan: LinkedIn, CV, evento, búsqueda?         | GA4 + campañas UTM; referrer para visitas sin campaña              |
| ¿Qué proyectos y contactos generan interés?           | Eventos personalizados de GA4; opcionalmente Vercel Pro/Enterprise |
| ¿Qué búsquedas en Google me muestran y generan clics? | Google Search Console                                              |
| ¿Cómo carga el sitio en dispositivos reales?          | Vercel Speed Insights                                              |

### Configuración sugerida

**Vercel Web Analytics + Speed Insights**, opcionales:

```dotenv
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
NEXT_PUBLIC_VERCEL_ANALYTICS=true
NEXT_PUBLIC_SPEED_INSIGHTS=true
NEXT_PUBLIC_VERCEL_CUSTOM_EVENTS=false
```

Activá además Analytics y Speed Insights en el proyecto de Vercel y redeployá. Los planes tienen cuotas y ventanas de retención: revisá las condiciones vigentes. Los eventos personalizados de Vercel requieren **Pro/Enterprise**; no se presupone que tengas ese plan por ser un usuario avanzado en código. Para habilitarlos, activá `NEXT_PUBLIC_VERCEL_CUSTOM_EVENTS=true`; el adaptador manda como máximo dos propiedades de cada evento. Los reportes UTM nativos de Vercel tienen requisitos de plan adicionales; para campañas completas, esta implementación contempla GA4.

**GA4**, opcional e independiente de Vercel:

1. Creá una propiedad y un flujo web en Google Analytics.
2. Copiá tu Measurement ID real a `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`.
3. En el flujo, desactivá la **medición mejorada automática**: esta implementación envía sus propias pageviews, clics, scroll y engagement. No instales otro tag de GA4 por GTM: evitarías duplicación de medición.
4. Redeployá. Aceptá métricas y revisá Realtime o DebugView.
5. En GA4, marcá `contact_click` como evento clave si ese es tu objetivo. Recordá que es intención de contacto, no lead confirmado.
6. Creá dimensiones personalizadas para `project`, `placement`, `channel`, `section` y, si las necesitás para eventos, `utm_source`, `utm_medium`, `utm_campaign`. Los parámetros de campaña en las pageviews permiten también los informes de adquisición estándar.
7. Definí retención, acceso y exportación de informes en tu propiedad. Para histórico propio y análisis SQL, podés configurar la exportación a BigQuery desde GA4.

La inicialización usa `send_page_view: false`; el componente mide una pageview por navegación de ruta. Los cambios de hash dentro de la misma página no crean pageviews nuevas. Google Signals y personalización publicitaria quedan desactivados. En development no se mide salvo que actives explícitamente `NEXT_PUBLIC_ANALYTICS_DEBUG=true`.

### Contrato de eventos

| Evento             | Propiedades              | Interpretación                                               |
| ------------------ | ------------------------ | ------------------------------------------------------------ |
| `page_view`        | URL saneada + atribución | Carga/navegación de ruta; GA4 manual, Vercel SDK             |
| `navigation_click` | `target`                 | Navegación desde la interfaz                                 |
| `project_open`     | `project`, `placement`   | Interés por un caso                                          |
| `outbound_click`   | `target`, `placement`    | Salida a GitHub o al proyecto                                |
| `contact_click`    | `channel`, `placement`   | Apertura de email/LinkedIn o acceso a sección de contacto    |
| `email_copy`       | `placement`              | Clipboard exitoso                                            |
| `section_view`     | `section`                | Al menos 25% de la sección visible, una vez por ruta/montaje |
| `scroll_depth`     | `percent`                | Umbrales 25, 50, 75 y 90, una vez por ruta/montaje           |
| `engaged_30s`      | `page`                   | 30 segundos de tiempo visible, una vez por ruta/montaje      |

GA4 recibe la atribución permitida además de las propiedades del evento. Vercel recibe las propiedades curadas del evento (máximo dos); su SDK gestiona las pageviews y el referrer. El CTA que solo lleva a la sección de contacto se distingue por `channel=section`; para medir intención de comunicación filtrá `channel=email` o `linkedin`.

### Campañas para LinkedIn, CV y networking

```bash
npm run campaign -- https://tu-dominio.com linkedin social perfil
npm run campaign -- https://tu-dominio.com cv pdf postulaciones
npm run campaign -- https://tu-dominio.com tci qr networking
npm run campaign -- https://tu-dominio.com linkedin social feria-aveit post-01
```

Enlazá estas URLs en cada canal. `utm_content` permite distinguir ubicaciones o publicaciones. Usá etiquetas públicas: letras, números, guiones y guiones bajos, máximo 80 caracteres. **Nunca nombres de personas, emails o información privada**.

La implementación conserva primera y última atribución en `sessionStorage` después del consentimiento; los eventos usan la última campaña de esa pestaña. GA4 conserva además su propia atribución de adquisición. No es un modelo completo de atribución multicanal entre dispositivos. Referencias pueden faltar por bloqueo de scripts, rechazo de consentimiento, apps que no mandan referrer o políticas del navegador: ese tráfico puede aparecer como directo.

### Privacidad y depuración

Los SDKs cargan únicamente con configuración activa, entorno habilitado y consentimiento. La elección se guarda en localStorage; la atribución dura la sesión de la pestaña. Retirar el consentimiento detiene la medición mediante recarga, elimina la atribución y las cookies de GA accesibles. Un cambio de preferencia en otra pestaña se sincroniza mediante recarga.

Se eliminan parámetros arbitrarios y fragmentos de las URLs enviadas por nuestros adaptadores. El referrer propio se reduce al dominio. No se solicita nombre, email ni identificación del visitante; saber **quién es una persona concreta** requiere que se presente voluntariamente. No se usa fingerprinting propio ni una lista de visitantes identificados.

Para probar sin un proveedor, activá solo `NEXT_PUBLIC_ANALYTICS_DEBUG=true`, reiniciá `npm run dev`, aceptá y mirá los mensajes `[analytics]` de la consola. Para probar GA4 sin contaminar tu propiedad real, usá una propiedad de prueba. La prueba local de consola no demuestra entrega al proveedor.

Comprobaciones en navegador antes de tu lanzamiento:

- Sin consentimiento / al rechazar: no cargar scripts ni requests a proveedores de analítica.
- Tras aceptar: pageview por ruta y eventos al interactuar. Navegar a un proyecto no duplica pageviews.
- Probar una campaña UTM y corroborar origen en informes; un hash no crea pageview.
- Revocar desde el footer, verificar que se detenga la medición y se elimine la atribución.
- Revisar menú móvil, filtros, clipboard y teclado a 375 px y escritorio.

## Validación de esta entrega

Build de producción, typecheck, nueve tests de saneamiento/idioma, Prettier y smoke tests del HTML estático. Se revisaron portada, los cinco casos, privacidad y 404 en español e inglés con Chrome, tanto a 375 px como en escritorio. El encabezado y el menú se probaron además en nueve anchos entre 320 y 1440 px, sin desbordamientos. Por debajo de 1001 px se usa el menú compacto para dejar espacio al selector.

Se comprobaron foco visible, teclado, filtros, navegación cliente, persistencia tras recargar, posición de lectura, URL con UTM/fragmento y metadatos españoles comparados con el HTML anterior. No se detectaron errores de hidratación. El selector pasó una auditoría automatizada axe de WCAG A/AA. El idioma siguió funcionando durante la navegación cliente con localStorage bloqueado; los mensajes de almacenamiento y los estados de éxito/error del clipboard se verificaron en ambos idiomas.

Con el modo de depuración local se verificaron aceptación, rechazo y retirada del consentimiento, limpieza de atribución/cookies GA y los contratos de eventos `outbound_click`, `project_open`, `contact_click` y `email_copy` con atribución UTM. Cambiar el idioma no produjo pageviews adicionales ni concedió permiso para métricas. La configuración normal se restauró para el build final. La recepción real en GA4/Vercel queda pendiente de validación con los proveedores; las pruebas locales demuestran el comportamiento del sitio y sus adaptadores, no entrega externa. No se encontró una integración de Clarity en el repositorio. No se publicó en producción.

## Fuentes del contenido

Datos profesionales y personales aportados en nuestras conversaciones. Selección y visibilidad de repos verificadas con GitHub el 20/10/2026. Detalles de ESP32 y robótica basados en sus README públicos. El contacto usa `marciobagnus@gmail.com` y los perfiles `marciobagnus` compartidos previamente; están centralizados para actualizarlos fácilmente.

Documentación técnica consultada:

- https://nextjs.org/docs/app/getting-started/installation
- https://vercel.com/docs/analytics/custom-events
- https://vercel.com/docs/analytics/limits-and-pricing
- https://vercel.com/docs/analytics/using-web-analytics
- https://developers.google.com/analytics/devguides/collection/ga4/views
- https://github.com/marciobagnus/esp32-iot-web-server
- https://github.com/marciobagnus/proyecto_robotica
- https://github.com/marciobagnus/loomarq-web
- https://github.com/marciobagnus/bagnus-platform
- https://github.com/marciobagnus/quasar
