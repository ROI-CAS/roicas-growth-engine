# Auditoría SEO, GEO y AEO — ROICAS

**Fecha:** 11 de diciembre de 2026  
**Alcance:** sitio público `roicas.com` y compilación local con dos nuevos artículos incorporados. La auditoría OpenSEO y los datos de Search Console corresponden al sitio público antes de publicar estos cambios; la verificación local confirma el HTML estático que se generará al desplegarlos.

## Resumen ejecutivo

Los fundamentos técnicos de SEO están en buen estado: las 29 páginas de la compilación tienen HTML, título único, canonical, metadatos y JSON-LD; robots y sitemap son válidos. Los dos artículos nuevos se incorporan como rutas estáticas indexables y aparecerán en el sitemap actualizado al desplegar.

No existe un mecanismo que garantice que Google indexe automáticamente cada post al publicarlo. Un sitemap actualizado ayuda a Google a descubrir URL, pero Google decide si y cuándo indexarlas. La API de Indexing de Google solo admite páginas de ofertas de empleo y transmisiones en directo, no artículos de blog. Después del despliegue se recomienda enviar una vez el sitemap en Search Console y solicitar la indexación de las dos URL con Inspección de URL.

El estado SEO de base es correcto, con tareas pendientes en contenido antiguo, jerarquía de encabezados y descubribilidad interna de dos páginas. GEO/AEO tiene bases técnicas, pero no hay medición de visibilidad en respuestas de IA: el tracker de OpenSEO aún no está configurado y no se deben atribuir resultados que no se han medido.

## Estado por área

| Área | Estado | Evidencia y siguiente acción |
|---|---|---|
| HTML e indexabilidad | Cumple en compilación local | 29 páginas generadas con contenido renderizado en HTML; rutas de los dos artículos incluidas. Confirmar la inspección de URL en Google después del despliegue. |
| Títulos, metadatos y canonical | Cumple en compilación local | `check:seo` encontró títulos únicos y canonical en las 29 páginas. Los títulos de ambos artículos se ajustaron para ser concisos. |
| Datos estructurados | Cumple parcialmente | JSON-LD del sitio y BlogPosting/BreadcrumbList están presentes en las páginas. La auditoría pública detectó BreadcrumbList en las páginas de blog inspeccionadas; no se observó un resultado enriquecido específico de artículo. Validar en Rich Results Test una vez publicado. |
| Sitemap y robots | Cumple | Sitemap dinámico incluye las nuevas rutas al compilar; `robots.txt` permite rastreo y declara sitemap. Se corrigió la exclusión de `/politica-privacidad`, página `noindex`, del sitemap. |
| Imágenes editoriales | Cumple en los dos artículos | Imágenes específicas de cada tema, alt descriptivo y rutas locales ya existentes; dimensiones 1400 × 788. No se reutilizan imágenes genéricas. |
| Descubrimiento interno | Parcial | OpenSEO marcó como huérfanas `/diagnostico-digital` y `/wp-doctor`. Revisar enlaces entrantes en la navegación y páginas de servicio; confirmar si el aviso es válido antes de modificar arquitectura. |
| GEO y AEO | Base implementada; visibilidad no medida | Bots permitidos por la regla general de `robots.txt`; contenido organizado con encabezados, respuestas directas y preguntas frecuentes. OpenSEO no tiene motores/runs de visibilidad configurados. `llms.txt` no es requisito de Google y no se considera un criterio obligatorio. |
| Rendimiento | Atención en móvil | Ubersuggest muestra resultados de laboratorio de LCP: 3,6 s móvil y 0,77 s escritorio. No se devolvieron datos de campo/Core Web Vitals. El build advierte un bundle JS de 702,47 kB (224,37 kB gzip). Priorizar reducción de JS/CSS y comprobar en dispositivos y usuarios reales. |
| Analítica y consentimiento | Integrado en código; falta validar el contenedor | GTM `GTM-M759MBXT` carga de forma asíncrona, tras aceptación de cookies y en tiempo de inactividad. Configurar dentro de GTM la etiqueta GA4 que use el ID existente `G-4ZVPB9K4QC` y eventos necesarios; el estado del contenedor no se puede comprobar desde el repositorio. |

## Auditoría OpenSEO del sitio público

El rastreo OpenSEO recorrió 32 de 32 URL y obtuvo respuestas correctas. Señaló 24 observaciones en siete categorías:

- **2 posibles páginas huérfanas:** `/diagnostico-digital` y `/wp-doctor`; comprobar enlaces internos antes de corregir.
- **9 títulos largos:** observación sobre artículos ya existentes; revisar editorialmente y evitar cambiar los que tengan una intención de búsqueda distinta.
- **5 vistas con parámetros canonizadas a `/blog`:** comportamiento esperado para filtros, no requiere corrección.
- **3 metadescripciones cortas** en páginas de privacidad/términos y **2 largas** en artículos existentes; revisar límites y claridad en una actualización editorial posterior.
- **2 saltos de jerarquía de encabezados:** home y `/diagnostico-digital`; revisar semántica sin cambiar la composición visual.
- **1 página `noindex` dentro del sitemap:** `/politica-privacidad`; corregido en la generación local del sitemap.

La auditoría OpenSEO no ejecutó Lighthouse. Sus observaciones describen el snapshot público anterior a este despliegue, no el estado live de los dos posts nuevos.

## Search Console y oportunidad orgánica

La consulta de OpenSEO de los últimos tres meses (8 de septiembre–8 de diciembre de 2026) devolvió 41 combinaciones de consulta/página; todas registraron cero clics en esa muestra. Tres artículos ya publicados inspeccionados constaban como “Enviada e indexada”, con rastreo móvil permitido y canonical coincidente. Esto confirma que el flujo de sitemap/descubrimiento funciona para contenido anterior, pero no permite anticipar fecha ni resultado para los posts nuevos.

Los temas de los nuevos artículos se eligieron con investigación de Ubersuggest y revisión de consultas de Search Console para reducir solapamiento con temas ya cubiertos. Ubersuggest estima para Colombia/español 140 búsquedas mensuales y dificultad SEO 16 para “calendario de contenidos para redes sociales”; para “lead calificado”, 50 búsquedas y dificultad 24. Son estimaciones de herramienta, no tráfico garantizado. OpenSEO no aportó métricas adicionales de palabras clave en esta ejecución por límite de créditos del proyecto.

## Publicación e indexación recomendadas

1. Desplegar la compilación que contiene los dos artículos y el sitemap actualizado.
2. Abrir `https://www.roicas.com/sitemap.xml` y confirmar las URL `/blog/calendario-de-contenidos-redes-sociales` y `/blog/lead-calificado-criterios-marketing-ventas`.
3. En Search Console, enviar o actualizar el sitemap si corresponde y usar Inspección de URL → **Solicitar indexación** para cada artículo. Esto solicita rastreo; no garantiza inclusión ni una fecha determinada.
4. Comprobar cada URL en Rich Results Test y volver a inspeccionarla cuando Google la rastree.
5. Verificar GTM con Tag Assistant tras el despliegue y tras aceptar cookies. Confirmar que las etiquetas GA4 están configuradas en el contenedor antes de evaluar eventos.

Google reserva la API de Indexing para páginas `JobPosting` y páginas de transmisiones en directo; no debe usarse para forzar indexación de posts normales. Un sitemap facilita el descubrimiento, no obliga a indexar.

## Verificación local

- `npm run build`: completó correctamente, generó HTML estático para 29 páginas y 404.
- `npm run check:seo`: completó correctamente; verificó HTML, títulos únicos, canonical, metadatos, JSON-LD, sitemap, imagen y 404.
- No se ejecutó una medición real de Core Web Vitals ni validación de Tag Assistant. El sitio público no se volvió a auditar después del despliegue.

## Fuentes de referencia

- [Google Indexing API: páginas elegibles](https://developers.google.com/search/apis/indexing-api/v3/quickstart)
- [Search Console: inspeccionar y solicitar indexación de una URL](https://support.google.com/webmasters/answer/12482179)
- [Google Tag: configurar el estado de consentimiento](https://developers.google.com/tag-platform/security/guides/consent)
- [OpenSEO: rastreo público de `roicas.com`](https://www.roicas.com/)
