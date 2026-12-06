# RepBuzz official landing
Objective: a static, localized product landing page. Branch: `feat/repbuzz-landing`.
Delivery: local work-unit commits, ask-on-risk for publication. Runner: npm, Node test runner, production build and browser. Forecast: about 1,000 authored lines, excluding the original brief, lockfile and visual assets.

## Specs

- **S1 — Product and scope:** “Crear una landing page sencilla, espectacular visualmente, memorable y efectiva”; “No inventes funcionalidades, estadísticas, testimonios, valoraciones, premios ni cifras de usuarios.” “No hagas ninguna mención a planes de pago, Pro, Premium, suscripciones, precios o monetización.” See L1 §§1, 3, 14 and 16 for product claims, exclusions and success criteria.
- **S2 — Foundation:** “Astro.” “TypeScript.” “Tailwind CSS.” “Vite, mediante la integración nativa de Astro.” “npm como gestor de paquetes.” “Utiliza generación estática, componentes reutilizables y la mínima cantidad de JavaScript necesario.” See L1 §§2 and 13.
- **S3 — Brand and editorial layout:** “Respeta estrictamente la identidad visual actual de RepBuzz.” “Utiliza capturas reales de RepBuzz.” “Entrena. Descansa. Repite.” “Entrena sin distracciones.” “Todo lo esencial.” “Tu entrenamiento. Tus reglas.” See L1 §§4–6 and 9.
- **S4 — Downloads:** “Utiliza botones oficiales de App Store y Google Play con sus recursos gráficos autorizados.” App Store: `https://apps.apple.com/app/id6757653183`; Google Play: `https://play.google.com/store/apps/details?id=com.alejandroestevemaza.gymtimerpro`. “No presupongas que un idioma corresponde necesariamente a un país.” “No solicites permisos de geolocalización.” L1 §7.
- **S5 — Languages:** “La web debe estar disponible en todos los idiomas que actualmente admite RepBuzz.” “La selección manual debe prevalecer sobre la detección automática.” “No fuerces redirecciones sobre rutas de idioma elegidas expresamente por el usuario.” See L1 §8 for ordering, persistence, full localization and RTL requirements.
- **S6 — SEO:** “Etiquetas hreflang.” “Canonical URLs.” “x-default.” “Open Graph.” “Sitemap multilingüe.” “robots.txt.” “Datos estructurados de tipo MobileApplication cuando corresponda.” Canonical origin: `https://repbuzz.alejandro-esteve.com`. See L1 §11.
- **S7 — Quality and handoff:** “Aplica criterios WCAG 2.2 AA.” “Respeta `prefers-reduced-motion`.” “Aspira a puntuaciones superiores a 95 en Lighthouse en rendimiento, accesibilidad, buenas prácticas y SEO, siempre que las condiciones de medición lo permitan.” “Realiza una revisión visual en escritorio y móvil. No te limites a comprobar que el código compila.” “Entrega también un README breve con las instrucciones de instalación, desarrollo, compilación y despliegue.” See L1 §§10, 12 and 15.

## Tasks

- [x] T1 — S4–S6: verified locale matching, entry routing rules and centralized destinations; inline (dependent foundation); `233630e`, five unit tests and independent emitted-script recheck passed.
- [ ] T2 — S1–S7: static framework, branded landing, native captures, translations, downloads/legal, SEO, docs and visual checks; inline (uses T1); `78b4edb`, partial (native review unavailable for the original candidate); Risk: item 5 (new dependencies and build environment).

## Log

- L2: “dentro de /Users/alejandroestevemaza/Code encontraras multiples proyectos con nombre gymtimerpro , en todos  ellos podras encontrar”
- L3: “https://repbuzz.alejandro-esteve.com”
- Evidence: checked-in app locale directories on both platforms cover `da,de,en,es,fr,hi,it,ja,ko,nb,nl,pt-BR,pt-PT,sv,zh-Hans`; `en` fallback, no RTL. Promo originals use navy `#071A46/#020D34`, blue `#087BFF`, orange `#FF850B`, pale text `#E3E8F4`, white and Arial; use the app mark, not a fabricated wordmark. Real localized iOS simulator screenshots with demo data are present. Store-linked policy expressly covers iOS only. Mobile repos are read-only sources. Baseline `6a6034f3a1b35d1355d5202f39a30dc9167a0a1b`.
- T1 RED: `node --test tests/locales.test.mjs` failed without the locale module; GREEN: all four tests pass. Offline install with cached July 14 registry metadata completed; no blocked install scripts were approved. `npm run check` and `npm run build` passed.
- T2 RED: `npm run verify:build` failed on the placeholder Danish page's missing headline. GREEN: both production assertions passed with localized pages, both store links and asset files. The first browser visual review caught a prohibited label in the full timer capture, so the hero now uses the original countdown panel cropped below the configuration section.
- Browser: desktop and a 390px mobile viewport reviewed; all 15 locale pages fit a 320px viewport, with both download actions visible by 490px down the viewport. Tested keyboard open/Tab/Escape and explicit French route versus saved Portuguese (Portugal) at `/`. Local Spanish Lighthouse: 100 accessibility, 100 best practices, 100 SEO; browser load LCP 132ms and CLS 0 in a single unthrottled local run. No Lighthouse performance score or field data.
- Publication caveats: the existing policy only covers iOS; the footer labels it accordingly. No Hindi artwork was available through the official Apple badge endpoints inspected; display official English artwork adjacent to Hindi text for that locale.
- Independent verification found that `Intl.Locale.maximize()` inferred a supported language for `und` and masked later preferences. The new regression reproduced `en`/`pt-PT` instead of `fr`/`ja`; skipping undetermined languages before maximizing passed the focused test, all five unit tests, both static checks, type checking and production build. Independent recheck pending.
- Clean `npm ci --offline` from the lockfile succeeded in scratch on Node 26.13.1 and produced the same 16 pages; both static checks passed. Node 22.18 was unavailable locally. No dependency script permissions were changed.
- Independent S5 recheck passed the focused regression, rebuilt all 16 pages, and passed three emitted-script probes. T1 commit `233630e` assessed medium/under_budget against the baseline. Its boundary remains open for the subsequent high-risk site commit.
- T2 commit `78b4edb`: 755 authored changed lines excluding the downloaded/generated artwork, lockfile and logbook; T1+T2 total 880. The static check, 5 unit tests, 2 built-page tests, isolated offline install and 16-page build passed on Node 26.13.1. Independent verifier ran and rechecked the sole reproduced functional blocker.
- Native assessment of the open T1–T2 slice: high/high_risk (item 5). Exact START returned `lens_context_budget_exceeded`, `mutation_outcome: not_started`; no native review ran and no authority was created. The same slice was not retried. Any later review needs a smaller candidate; neither local commits nor the review assessment authorize publication. No push or deployment performed.
- L4: “ya he actualizaro la politica para que crubra tambien android”. The published policy explicitly states that it applies to RepBuzz on iOS and Android. The same link now has a platform-neutral label in all 15 locales; the iOS attribution on the Apple terms link is unchanged.
- L4 verification: the new built-page test failed on the old iOS-only privacy label and then passed for all 15 locales. Type checking, 16-page build, five unit tests, three static checks and `git diff --check` all passed. Native assessment of this update: medium/under_budget; no review due.
- The user supplied Apple's artwork package. The black Hindi App Store SVG (`Download_on_the_App_Store_Badge_Blk_IN_CI_091224.svg`) is included byte-for-byte, and replaces both English fallback placements while retaining their Hindi accessible names. Visual readback confirmed the Devanagari artwork.

### L1 — User brief (verbatim)
# Proyecto: Web oficial de RepBuzz

Actúa como un desarrollador frontend senior, director creativo y diseñador especializado en experiencias digitales de alto nivel, diseño de producto, identidad visual y optimización de conversión.

Tu objetivo es diseñar y desarrollar la web oficial de **RepBuzz**, una aplicación móvil de entrenamiento de fuerza disponible para iOS y Android.

## 1. Objetivo

Crear una landing page sencilla, espectacular visualmente, memorable y efectiva, orientada exclusivamente a:

- Presentar RepBuzz.
- Comunicar sus principales fortalezas.
- Generar confianza en el producto.
- Conseguir descargas desde App Store y Google Play.

Prioriza la calidad sobre la cantidad. Es preferible tener tres secciones extraordinariamente bien diseñadas que diez mediocres.

La web debe transmitir la sensación de estar ante un producto tecnológico cuidado, profesional y con personalidad propia.

## 2. Stack tecnológico obligatorio

- Astro.
- TypeScript.
- Tailwind CSS.
- Vite, mediante la integración nativa de Astro.
- npm como gestor de paquetes.

Utiliza generación estática, componentes reutilizables y la mínima cantidad de JavaScript necesario.

No utilices frameworks adicionales de frontend, backend, bases de datos ni dependencias innecesarias.

## 3. Comprensión del producto

RepBuzz es una aplicación diseñada para personas que realizan entrenamientos de fuerza y quieren controlar sus descansos, registrar sus series y seguir su progreso sin complicaciones.

Su filosofía es:

**Más entrenamiento. Menos distracciones.**

Los principales argumentos de valor que debe transmitir la web son:

- **Simplicidad:** una experiencia directa, intuitiva y sin complicaciones innecesarias.
- **Control de descansos:** temporizador especializado en entrenamiento de fuerza.
- **Control de series:** evita perder la cuenta durante el entrenamiento.
- **Rutinas y progreso:** organización y seguimiento de los entrenamientos.
- **Privacidad:** el entrenamiento del usuario le pertenece.
- **Sin registro obligatorio:** empezar a utilizar la aplicación sin crear una cuenta.
- **Ligereza:** una aplicación que prioriza lo esencial.

No presentes estas características como exclusivas del mercado si no existe evidencia de ello.

Antes de publicar afirmaciones comerciales, comprueba que las funcionalidades y características anunciadas se corresponden con la aplicación real y con su disponibilidad en cada plataforma.

No inventes funcionalidades, estadísticas, testimonios, valoraciones, premios ni cifras de usuarios.

No hagas ninguna mención a planes de pago, Pro, Premium, suscripciones, precios o monetización.

## 4. Identidad visual

Respeta estrictamente la identidad visual actual de RepBuzz.

Antes de diseñar:

- Examina los recursos gráficos disponibles.
- Identifica la paleta cromática real.
- Analiza el logotipo, icono, tipografía e interfaz de la aplicación.
- Utiliza capturas reales de RepBuzz.
- Extrae los elementos visuales que permitan trasladar la personalidad de la aplicación a la web.

No rediseñes la marca ni introduzcas colores arbitrarios.

Si no tienes acceso a los recursos necesarios para identificar correctamente la marca, solicítalos antes de avanzar con el diseño definitivo.

## 5. Dirección artística y calidad del diseño

**No quiero una landing page genérica, aburrida, predecible o con apariencia de plantilla generada por inteligencia artificial.**

Aspira a la calidad visual de los mejores proyectos de Awwwards, Godly, Land-book y One Page Love, combinada con la atención al detalle de las webs de productos de Apple y las grandes marcas deportivas.

No copies diseños existentes. Construye una dirección artística propia para RepBuzz.

Emplea técnicas avanzadas de diseño web cuando aporten valor:

- Composiciones editoriales y asimétricas.
- Jerarquías tipográficas expresivas.
- Tipografía de gran formato y escalado fluido.
- Uso intencionado del espacio negativo.
- Superposición de elementos y profundidad visual.
- Mockups de dispositivos cuidadosamente integrados.
- Composiciones que rompan la cuadrícula convencional.
- Contrastes de escala, ritmo, color y textura.
- Microinteracciones refinadas.
- Animaciones de entrada y transiciones sutiles.
- Máscaras, recortes y recursos gráficos personalizados.
- Integración creativa de las capturas reales de la aplicación.
- Cambios de composición entre secciones que mantengan el interés visual.

El diseño debe ser atrevido, dinámico, deportivo, tecnológico y elegante, sin resultar recargado.

Cada elemento debe tener una razón funcional o estética para existir.

Evita expresamente:

- La típica sucesión de secciones SaaS.
- Las cuadrículas repetitivas de tarjetas idénticas.
- Los iconos genéricos utilizados como decoración.
- El abuso de degradados, sombras y glassmorphism.
- Las animaciones excesivas.
- Los fondos de partículas sin propósito.
- Los diseños que parecen plantillas de Tailwind.
- Las ilustraciones que no aportan información.
- Los textos comerciales genéricos.
- Las fotografías de gimnasio de stock sin valor diferencial.

La espectacularidad debe proceder de la calidad de la composición, la dirección artística y la presentación del producto, no de acumular efectos.

## 6. Estructura de la web

Limita la web a las secciones estrictamente esenciales.

### A. Cabecera minimalista

Incluir únicamente:

- Logotipo de RepBuzz.
- Selector de idioma discreto y accesible.
- Acceso directo a los botones de descarga, si aporta valor en la composición.

No crear menús de navegación innecesarios.

### B. Hero de alto impacto

Es la sección más importante de toda la web.

En los primeros segundos, el visitante debe comprender qué es RepBuzz, para qué sirve y cómo descargarla.

Incluir:

- Un titular contundente y memorable.
- Una descripción breve de la propuesta de valor.
- Una composición visual espectacular utilizando capturas reales de RepBuzz.
- Botones oficiales de descarga para App Store y Google Play.

Posible dirección creativa para el titular:

**Entrena. Descansa. Repite.**

O bien:

**Más entrenamiento. Menos distracciones.**

Selecciona y refina el mensaje que mejor encaje con la composición y el posicionamiento del producto.

No sobrecargues esta sección con información secundaria.

### C. Fortalezas del producto

Presentar las características más relevantes mediante una composición visual creativa, atractiva y diferenciada.

Agrupar los beneficios en torno a tres grandes conceptos:

**Entrena sin distracciones.**

Controla los descansos y las series sin complicaciones.

**Todo lo esencial.**

Organiza tus rutinas, registra tus entrenamientos y sigue tu progreso.

**Tu entrenamiento. Tus reglas.**

Una experiencia sencilla, ligera, privada y sin necesidad de registrarte, siempre que estas características estén verificadas.

Combina textos breves con capturas reales de la interfaz. Evita convertir esta sección en un catálogo de funcionalidades o en una cuadrícula convencional de tarjetas.

Explica los beneficios para el usuario, no solamente las características técnicas.

### D. Cierre y llamada a la acción

Finaliza con una composición visual memorable y una invitación directa a descargar RepBuzz.

Incluye nuevamente los botones oficiales de App Store y Google Play.

Integra este bloque con un footer minimalista que contenga los enlaces reales de privacidad, soporte y demás información legal necesaria.

No añadas secciones de relleno.

## 7. Descargas

Utiliza botones oficiales de App Store y Google Play con sus recursos gráficos autorizados.

Identificadores de las aplicaciones:

**App Store**

https://apps.apple.com/app/id6757653183

**Google Play**

https://play.google.com/store/apps/details?id=com.alejandroestevemaza.gymtimerpro

Adapta los textos de los botones, el idioma y, cuando corresponda, la región de los enlaces a las preferencias del visitante.

Utiliza los mecanismos oficiales de localización de cada tienda.

Cuando no pueda determinarse la región de manera fiable, utiliza el enlace general correspondiente y deja que la tienda gestione el país del usuario.

No presupongas que un idioma corresponde necesariamente a un país.

No solicites permisos de geolocalización.

Ambos botones deben estar disponibles independientemente del dispositivo desde el que se visite la web.

## 8. Internacionalización

La web debe estar disponible en todos los idiomas que actualmente admite RepBuzz.

Antes de implementar las traducciones, identifica los idiomas y locales reales a partir de los recursos de internacionalización de la aplicación.

No inventes idiomas ni omitas los existentes.

Implementa:

- Detección automática del idioma preferido del navegador.
- Compatibilidad con las preferencias ordenadas de `navigator.languages`.
- Selección manual del idioma.
- Persistencia local de la elección manual.
- Rutas localizadas e independientes.
- Idioma de respaldo cuando el idioma solicitado no esté disponible.
- Traducción completa de textos, botones, metadatos y elementos de accesibilidad.
- Adaptación de los recursos gráficos localizados.
- Compatibilidad con escritura RTL si alguno de los idiomas de la aplicación lo requiere.

La selección manual debe prevalecer sobre la detección automática.

No fuerces redirecciones sobre rutas de idioma elegidas expresamente por el usuario.

Utiliza la internacionalización de Astro y archivos de traducción centralizados y tipados.

Las traducciones deben ser naturales, coherentes con la terminología de RepBuzz y adaptadas al contexto cultural. No deben parecer traducciones literales.

El diseño debe funcionar correctamente en idiomas con textos considerablemente más largos o diferentes sistemas de escritura.

## 9. Responsive design

Diseña una experiencia excelente tanto en escritorio como en dispositivos móviles.

Aplica un enfoque mobile-first, pero desarrolla composiciones específicas para cada tamaño de pantalla.

No te limites a apilar verticalmente el diseño de escritorio.

Presta especial atención a:

- Legibilidad.
- Escalado tipográfico.
- Posicionamiento de los mockups.
- Espaciado.
- Visibilidad de los botones de descarga.
- Navegación táctil.
- Ausencia de desbordamientos horizontales.
- Equilibrio de las composiciones.

La versión móvil es especialmente importante porque gran parte del tráfico podrá proceder de Instagram, TikTok y otras redes sociales.

## 10. Rendimiento y animaciones

La web debe reflejar la propia filosofía de RepBuzz: ligereza, sencillez y eficiencia.

Utiliza:

- HTML estático generado por Astro.
- Imágenes optimizadas y formatos modernos.
- SVG cuando resulte apropiado.
- Fuentes optimizadas.
- Carga diferida de imágenes secundarias.
- Priorización de los recursos visuales del hero.
- Animaciones CSS siempre que sea posible.
- JavaScript mínimo para internacionalización e interacciones necesarias.

Evita introducir librerías pesadas únicamente para realizar animaciones sencillas.

Respeta `prefers-reduced-motion`.

Aspira a puntuaciones superiores a 95 en Lighthouse en rendimiento, accesibilidad, buenas prácticas y SEO, siempre que las condiciones de medición lo permitan.

Presta especial atención a los Core Web Vitals.

## 11. SEO

Implementa correctamente el SEO técnico desde el principio:

- HTML semántico.
- Títulos y descripciones localizados.
- URLs limpias por idioma.
- Etiquetas hreflang.
- Canonical URLs.
- x-default.
- Open Graph.
- Metadatos para compartir en redes sociales.
- Sitemap multilingüe.
- robots.txt.
- Favicon basado en la identidad de RepBuzz.
- Datos estructurados de tipo MobileApplication cuando corresponda.

Trabaja de manera natural conceptos relacionados con temporizadores de gimnasio, descansos entre series, entrenamiento de fuerza y control de series.

No hagas keyword stuffing.

## 12. Accesibilidad

Aplica criterios WCAG 2.2 AA.

Garantiza contraste suficiente, navegación mediante teclado, estados de foco visibles, textos alternativos adecuados, etiquetas accesibles y controles táctiles de tamaño apropiado.

La creatividad visual no debe comprometer la usabilidad.

## 13. Arquitectura y calidad del código

Mantén una arquitectura sencilla, escalable y fácil de mantener.

- Componentes Astro reutilizables.
- TypeScript estricto.
- Separación entre contenido, traducciones, configuración y presentación.
- Variables y tokens de diseño centralizados.
- Configuración centralizada de los enlaces de descarga.
- Tailwind CSS como sistema principal de estilos.
- CSS personalizado para las composiciones que lo requieran.
- Dependencias mínimas.
- Código limpio y consistente.
- Sin abstracciones innecesarias.

La web debe poder desplegarse como un sitio estático sin necesidad de infraestructura compleja.

## 14. Restricciones de alcance

La web es exclusivamente informativa.

No implementar:

- Temporizadores interactivos.
- Herramientas de entrenamiento.
- Blog.
- Sistemas de autenticación.
- Formularios de registro.
- Paneles de usuario.
- Newsletter.
- Comercio electrónico.
- Comparativas de planes.
- Secciones de precios.
- Testimonios ficticios.
- Preguntas frecuentes de relleno.
- Banners promocionales innecesarios.
- Ventanas emergentes.
- Sistemas de seguimiento invasivos.

No amplíes el alcance sin autorización.

## 15. Metodología de trabajo

Antes de escribir código:

1. Examina el proyecto y los recursos disponibles.
2. Comprende la identidad visual y las funcionalidades reales de RepBuzz.
3. Identifica los idiomas disponibles.
4. Define una dirección artística coherente y diferenciadora.
5. Plantea la composición y jerarquía visual de las secciones.
6. Resuelve cualquier duda relevante antes de tomar decisiones que afecten a la marca o al producto.

Después, implementa la web completa y comprueba su funcionamiento.

Realiza una revisión visual en escritorio y móvil. No te limites a comprobar que el código compila.

Evalúa críticamente el resultado y refina cualquier elemento que parezca genérico, desproporcionado, repetitivo o poco cuidado.

Comprueba las traducciones, los enlaces, la accesibilidad, el rendimiento y la compilación de producción.

Entrega también un README breve con las instrucciones de instalación, desarrollo, compilación y despliegue.

## 16. Criterio final de éxito

El resultado debe parecer una web diseñada específicamente para RepBuzz por un equipo profesional de diseño y desarrollo, no una plantilla adaptada.

Debe ser:

- Visualmente impactante.
- Reconocible.
- Original.
- Minimalista.
- Rápida.
- Multilingüe.
- Accesible.
- Fácil de mantener.
- Orientada a conseguir descargas.

**Poco contenido, excelente diseño y máxima efectividad.**

No añadas elementos simplemente porque sean habituales en otras landing pages. Si algo no ayuda a comprender, valorar o descargar RepBuzz, cuestiona su presencia.
# Proyecto: Web oficial de RepBuzz

Actúa como un desarrollador frontend senior, director creativo y diseñador especializado en experiencias digitales de alto nivel, diseño de producto, identidad visual y optimización de conversión.

Tu objetivo es diseñar y desarrollar la web oficial de **RepBuzz**, una aplicación móvil de entrenamiento de fuerza disponible para iOS y Android.

## 1. Objetivo

Crear una landing page sencilla, espectacular visualmente, memorable y efectiva, orientada exclusivamente a:

- Presentar RepBuzz.
- Comunicar sus principales fortalezas.
- Generar confianza en el producto.
- Conseguir descargas desde App Store y Google Play.

Prioriza la calidad sobre la cantidad. Es preferible tener tres secciones extraordinariamente bien diseñadas que diez mediocres.

La web debe transmitir la sensación de estar ante un producto tecnológico cuidado, profesional y con personalidad propia.

## 2. Stack tecnológico obligatorio

- Astro.
- TypeScript.
- Tailwind CSS.
- Vite, mediante la integración nativa de Astro.
- npm como gestor de paquetes.

Utiliza generación estática, componentes reutilizables y la mínima cantidad de JavaScript necesario.

No utilices frameworks adicionales de frontend, backend, bases de datos ni dependencias innecesarias.

## 3. Comprensión del producto

RepBuzz es una aplicación diseñada para personas que realizan entrenamientos de fuerza y quieren controlar sus descansos, registrar sus series y seguir su progreso sin complicaciones.

Su filosofía es:

**Más entrenamiento. Menos distracciones.**

Los principales argumentos de valor que debe transmitir la web son:

- **Simplicidad:** una experiencia directa, intuitiva y sin complicaciones innecesarias.
- **Control de descansos:** temporizador especializado en entrenamiento de fuerza.
- **Control de series:** evita perder la cuenta durante el entrenamiento.
- **Rutinas y progreso:** organización y seguimiento de los entrenamientos.
- **Privacidad:** el entrenamiento del usuario le pertenece.
- **Sin registro obligatorio:** empezar a utilizar la aplicación sin crear una cuenta.
- **Ligereza:** una aplicación que prioriza lo esencial.

No presentes estas características como exclusivas del mercado si no existe evidencia de ello.

Antes de publicar afirmaciones comerciales, comprueba que las funcionalidades y características anunciadas se corresponden con la aplicación real y con su disponibilidad en cada plataforma.

No inventes funcionalidades, estadísticas, testimonios, valoraciones, premios ni cifras de usuarios.

No hagas ninguna mención a planes de pago, Pro, Premium, suscripciones, precios o monetización.

## 4. Identidad visual

Respeta estrictamente la identidad visual actual de RepBuzz.

Antes de diseñar:

- Examina los recursos gráficos disponibles.
- Identifica la paleta cromática real.
- Analiza el logotipo, icono, tipografía e interfaz de la aplicación.
- Utiliza capturas reales de RepBuzz.
- Extrae los elementos visuales que permitan trasladar la personalidad de la aplicación a la web.

No rediseñes la marca ni introduzcas colores arbitrarios.

Si no tienes acceso a los recursos necesarios para identificar correctamente la marca, solicítalos antes de avanzar con el diseño definitivo.

## 5. Dirección artística y calidad del diseño

**No quiero una landing page genérica, aburrida, predecible o con apariencia de plantilla generada por inteligencia artificial.**

Aspira a la calidad visual de los mejores proyectos de Awwwards, Godly, Land-book y One Page Love, combinada con la atención al detalle de las webs de productos de Apple y las grandes marcas deportivas.

No copies diseños existentes. Construye una dirección artística propia para RepBuzz.

Emplea técnicas avanzadas de diseño web cuando aporten valor:

- Composiciones editoriales y asimétricas.
- Jerarquías tipográficas expresivas.
- Tipografía de gran formato y escalado fluido.
- Uso intencionado del espacio negativo.
- Superposición de elementos y profundidad visual.
- Mockups de dispositivos cuidadosamente integrados.
- Composiciones que rompan la cuadrícula convencional.
- Contrastes de escala, ritmo, color y textura.
- Microinteracciones refinadas.
- Animaciones de entrada y transiciones sutiles.
- Máscaras, recortes y recursos gráficos personalizados.
- Integración creativa de las capturas reales de la aplicación.
- Cambios de composición entre secciones que mantengan el interés visual.

El diseño debe ser atrevido, dinámico, deportivo, tecnológico y elegante, sin resultar recargado.

Cada elemento debe tener una razón funcional o estética para existir.

Evita expresamente:

- La típica sucesión de secciones SaaS.
- Las cuadrículas repetitivas de tarjetas idénticas.
- Los iconos genéricos utilizados como decoración.
- El abuso de degradados, sombras y glassmorphism.
- Las animaciones excesivas.
- Los fondos de partículas sin propósito.
- Los diseños que parecen plantillas de Tailwind.
- Las ilustraciones que no aportan información.
- Los textos comerciales genéricos.
- Las fotografías de gimnasio de stock sin valor diferencial.

La espectacularidad debe proceder de la calidad de la composición, la dirección artística y la presentación del producto, no de acumular efectos.

## 6. Estructura de la web

Limita la web a las secciones estrictamente esenciales.

### A. Cabecera minimalista

Incluir únicamente:

- Logotipo de RepBuzz.
- Selector de idioma discreto y accesible.
- Acceso directo a los botones de descarga, si aporta valor en la composición.

No crear menús de navegación innecesarios.

### B. Hero de alto impacto

Es la sección más importante de toda la web.

En los primeros segundos, el visitante debe comprender qué es RepBuzz, para qué sirve y cómo descargarla.

Incluir:

- Un titular contundente y memorable.
- Una descripción breve de la propuesta de valor.
- Una composición visual espectacular utilizando capturas reales de RepBuzz.
- Botones oficiales de descarga para App Store y Google Play.

Posible dirección creativa para el titular:

**Entrena. Descansa. Repite.**

O bien:

**Más entrenamiento. Menos distracciones.**

Selecciona y refina el mensaje que mejor encaje con la composición y el posicionamiento del producto.

No sobrecargues esta sección con información secundaria.

### C. Fortalezas del producto

Presentar las características más relevantes mediante una composición visual creativa, atractiva y diferenciada.

Agrupar los beneficios en torno a tres grandes conceptos:

**Entrena sin distracciones.**

Controla los descansos y las series sin complicaciones.

**Todo lo esencial.**

Organiza tus rutinas, registra tus entrenamientos y sigue tu progreso.

**Tu entrenamiento. Tus reglas.**

Una experiencia sencilla, ligera, privada y sin necesidad de registrarte, siempre que estas características estén verificadas.

Combina textos breves con capturas reales de la interfaz. Evita convertir esta sección en un catálogo de funcionalidades o en una cuadrícula convencional de tarjetas.

Explica los beneficios para el usuario, no solamente las características técnicas.

### D. Cierre y llamada a la acción

Finaliza con una composición visual memorable y una invitación directa a descargar RepBuzz.

Incluye nuevamente los botones oficiales de App Store y Google Play.

Integra este bloque con un footer minimalista que contenga los enlaces reales de privacidad, soporte y demás información legal necesaria.

No añadas secciones de relleno.

## 7. Descargas

Utiliza botones oficiales de App Store y Google Play con sus recursos gráficos autorizados.

Identificadores de las aplicaciones:

**App Store**

https://apps.apple.com/app/id6757653183

**Google Play**

https://play.google.com/store/apps/details?id=com.alejandroestevemaza.gymtimerpro

Adapta los textos de los botones, el idioma y, cuando corresponda, la región de los enlaces a las preferencias del visitante.

Utiliza los mecanismos oficiales de localización de cada tienda.

Cuando no pueda determinarse la región de manera fiable, utiliza el enlace general correspondiente y deja que la tienda gestione el país del usuario.

No presupongas que un idioma corresponde necesariamente a un país.

No solicites permisos de geolocalización.

Ambos botones deben estar disponibles independientemente del dispositivo desde el que se visite la web.

## 8. Internacionalización

La web debe estar disponible en todos los idiomas que actualmente admite RepBuzz.

Antes de implementar las traducciones, identifica los idiomas y locales reales a partir de los recursos de internacionalización de la aplicación.

No inventes idiomas ni omitas los existentes.

Implementa:

- Detección automática del idioma preferido del navegador.
- Compatibilidad con las preferencias ordenadas de `navigator.languages`.
- Selección manual del idioma.
- Persistencia local de la elección manual.
- Rutas localizadas e independientes.
- Idioma de respaldo cuando el idioma solicitado no esté disponible.
- Traducción completa de textos, botones, metadatos y elementos de accesibilidad.
- Adaptación de los recursos gráficos localizados.
- Compatibilidad con escritura RTL si alguno de los idiomas de la aplicación lo requiere.

La selección manual debe prevalecer sobre la detección automática.

No fuerces redirecciones sobre rutas de idioma elegidas expresamente por el usuario.

Utiliza la internacionalización de Astro y archivos de traducción centralizados y tipados.

Las traducciones deben ser naturales, coherentes con la terminología de RepBuzz y adaptadas al contexto cultural. No deben parecer traducciones literales.

El diseño debe funcionar correctamente en idiomas con textos considerablemente más largos o diferentes sistemas de escritura.

## 9. Responsive design

Diseña una experiencia excelente tanto en escritorio como en dispositivos móviles.

Aplica un enfoque mobile-first, pero desarrolla composiciones específicas para cada tamaño de pantalla.

No te limites a apilar verticalmente el diseño de escritorio.

Presta especial atención a:

- Legibilidad.
- Escalado tipográfico.
- Posicionamiento de los mockups.
- Espaciado.
- Visibilidad de los botones de descarga.
- Navegación táctil.
- Ausencia de desbordamientos horizontales.
- Equilibrio de las composiciones.

La versión móvil es especialmente importante porque gran parte del tráfico podrá proceder de Instagram, TikTok y otras redes sociales.

## 10. Rendimiento y animaciones

La web debe reflejar la propia filosofía de RepBuzz: ligereza, sencillez y eficiencia.

Utiliza:

- HTML estático generado por Astro.
- Imágenes optimizadas y formatos modernos.
- SVG cuando resulte apropiado.
- Fuentes optimizadas.
- Carga diferida de imágenes secundarias.
- Priorización de los recursos visuales del hero.
- Animaciones CSS siempre que sea posible.
- JavaScript mínimo para internacionalización e interacciones necesarias.

Evita introducir librerías pesadas únicamente para realizar animaciones sencillas.

Respeta `prefers-reduced-motion`.

Aspira a puntuaciones superiores a 95 en Lighthouse en rendimiento, accesibilidad, buenas prácticas y SEO, siempre que las condiciones de medición lo permitan.

Presta especial atención a los Core Web Vitals.

## 11. SEO

Implementa correctamente el SEO técnico desde el principio:

- HTML semántico.
- Títulos y descripciones localizados.
- URLs limpias por idioma.
- Etiquetas hreflang.
- Canonical URLs.
- x-default.
- Open Graph.
- Metadatos para compartir en redes sociales.
- Sitemap multilingüe.
- robots.txt.
- Favicon basado en la identidad de RepBuzz.
- Datos estructurados de tipo MobileApplication cuando corresponda.

Trabaja de manera natural conceptos relacionados con temporizadores de gimnasio, descansos entre series, entrenamiento de fuerza y control de series.

No hagas keyword stuffing.

## 12. Accesibilidad

Aplica criterios WCAG 2.2 AA.

Garantiza contraste suficiente, navegación mediante teclado, estados de foco visibles, textos alternativos adecuados, etiquetas accesibles y controles táctiles de tamaño apropiado.

La creatividad visual no debe comprometer la usabilidad.

## 13. Arquitectura y calidad del código

Mantén una arquitectura sencilla, escalable y fácil de mantener.

- Componentes Astro reutilizables.
- TypeScript estricto.
- Separación entre contenido, traducciones, configuración y presentación.
- Variables y tokens de diseño centralizados.
- Configuración centralizada de los enlaces de descarga.
- Tailwind CSS como sistema principal de estilos.
- CSS personalizado para las composiciones que lo requieran.
- Dependencias mínimas.
- Código limpio y consistente.
- Sin abstracciones innecesarias.

La web debe poder desplegarse como un sitio estático sin necesidad de infraestructura compleja.

## 14. Restricciones de alcance

La web es exclusivamente informativa.

No implementar:

- Temporizadores interactivos.
- Herramientas de entrenamiento.
- Blog.
- Sistemas de autenticación.
- Formularios de registro.
- Paneles de usuario.
- Newsletter.
- Comercio electrónico.
- Comparativas de planes.
- Secciones de precios.
- Testimonios ficticios.
- Preguntas frecuentes de relleno.
- Banners promocionales innecesarios.
- Ventanas emergentes.
- Sistemas de seguimiento invasivos.

No amplíes el alcance sin autorización.

## 15. Metodología de trabajo

Antes de escribir código:

1. Examina el proyecto y los recursos disponibles.
2. Comprende la identidad visual y las funcionalidades reales de RepBuzz.
3. Identifica los idiomas disponibles.
4. Define una dirección artística coherente y diferenciadora.
5. Plantea la composición y jerarquía visual de las secciones.
6. Resuelve cualquier duda relevante antes de tomar decisiones que afecten a la marca o al producto.

Después, implementa la web completa y comprueba su funcionamiento.

Realiza una revisión visual en escritorio y móvil. No te limites a comprobar que el código compila.

Evalúa críticamente el resultado y refina cualquier elemento que parezca genérico, desproporcionado, repetitivo o poco cuidado.

Comprueba las traducciones, los enlaces, la accesibilidad, el rendimiento y la compilación de producción.

Entrega también un README breve con las instrucciones de instalación, desarrollo, compilación y despliegue.

## 16. Criterio final de éxito

El resultado debe parecer una web diseñada específicamente para RepBuzz por un equipo profesional de diseño y desarrollo, no una plantilla adaptada.

Debe ser:

- Visualmente impactante.
- Reconocible.
- Original.
- Minimalista.
- Rápida.
- Multilingüe.
- Accesible.
- Fácil de mantener.
- Orientada a conseguir descargas.

**Poco contenido, excelente diseño y máxima efectividad.**

No añadas elementos simplemente porque sean habituales en otras landing pages. Si algo no ayuda a comprender, valorar o descargar RepBuzz, cuestiona su presencia.
