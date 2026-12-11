# Auditoría SEO, GEO y AEO — ROICAS

**Fecha:** 11 de diciembre de 2026  
**Alcance:** rastreo OpenSEO del sitio público `roicas.com`, compilación local y comprobación directa del HTML de producción después del despliegue del commit `1a1fd11`.

## Resumen ejecutivo

Los fundamentos técnicos de SEO están en buen estado: las 29 páginas de la compilación tienen HTML, título único, canonical, metadatos y JSON-LD; robots y sitemap son válidos. Los dos artículos están publicados; Search Console ya marca uno como indexado y aún no reconoce la otra URL. Se ajustaron títulos SEO, descripciones fuera del rango recomendado y niveles de encabezados señalados por el rastreo.

No existe un mecanismo que garantice que Google indexe automáticamente cada post al publicarlo. Un sitemap actualizado ayuda a Google a descubrir URL, pero Google decide si y cuándo indexarlas. La API de Indexing de Google solo admite páginas de ofertas de empleo y transmisiones en directo, no artículos de blog. Después del despliegue se recomienda enviar una vez el sitemap en Search Console y solicitar la indexación de las dos URL con Inspección de URL.

El estado SEO técnico es correcto. Siguen pendientes la revisión de enlaces internos de dos páginas y el rendimiento móvil. GEO/AEO tiene bases técnicas, pero no hay medición de visibilidad en respuestas de IA: el tracker de OpenSEO aún no está configurado y no se deben atribuir resultados que no se han medido.

## Estado por área

| Área | Estado | Evidencia y siguiente acción |
|---|---|---|
| HTML e indexabilidad | Cumple en compilación local | 29 páginas generadas con contenido renderizado en HTML; rutas de los dos artículos incluidas. Confirmar la inspección de URL en Google después del despliegue. |
| Títulos, metadatos y canonical | Cumple en compilación local | `check:seo` encontró títulos únicos y canonical en las 29 páginas. Los títulos de ambos artículos se ajustaron para ser concisos. |
| Datos estructurados | Cumple parcialmente | JSON-LD del sitio y BlogPosting/BreadcrumbList están presentes en las páginas. La auditoría pública detectó BreadcrumbList en las páginas de blog inspeccionadas; no se observó un resultado enriquecido específico de artículo. Validar en Rich Results Test una vez publicado. |
| Sitemap y robots | Cumple | Sitemap dinámico incluye las nuevas rutas al compilar; `robots.txt` permite rastreo y declara sitemap. Se corrigió la exclusión de `/politica-privacidad`, página `noindex`, del sitemap. |
| Imágenes editoriales | Cumple en los dos artículos | Imágenes específicas de cada tema, alt descriptivo y rutas locales ya existentes; dimensiones 1400 × 788. No se reutilizan imágenes genéricas. |
| Descubrimiento interno | Parcial, intencional | OpenSEO marca `/diagnostico-digital` y `/wp-doctor` como huérfanas. Se conservan fuera de la navegación principal conforme a la decisión de mantener esas páginas como landings de campaña; no se añadió navegación que compita con sus destinos publicitarios. |
| GEO y AEO | Base implementada; visibilidad no medida | Bots permitidos por la regla general de `robots.txt`; contenido organizado con encabezados, respuestas directas y preguntas frecuentes. OpenSEO no tiene motores/runs de visibilidad configurados. `llms.txt` no es requisito de Google y no se considera un criterio obligatorio. |
| Rendimiento | Atención en móvil | Ubersuggest muestra resultados de laboratorio de LCP: 3,6 s móvil y 0,66 s escritorio. No se devolvieron datos de campo/Core Web Vitals. El build advierte un bundle JS de 703,27 kB (224,61 kB gzip). Priorizar reducción de JS/CSS y comprobar en dispositivos y usuarios reales. |
| Analítica y consentimiento | Integrado en código; falta validar el contenedor | GTM `GTM-M759MBXT` carga de forma asíncrona, tras aceptación de cookies y en tiempo de inactividad. Configurar dentro de GTM la etiqueta GA4 que use el ID existente `G-4ZVPB9K4QC` y eventos necesarios; el estado del contenedor no se puede comprobar desde el repositorio. |

## Auditoría OpenSEO del sitio público

El rastreo OpenSEO `fc527412-7d55-481b-88b5-36b865d609c4` recorrió 36 de 36 URL. Señaló 28 observaciones en siete categorías:

- **2 posibles páginas huérfanas:** `/diagnostico-digital` y `/wp-doctor`; comprobar enlaces internos antes de corregir.
- **11 títulos largos:** se eliminará el sufijo redundante del blog y se definen títulos SEO breves que conservan el tema de cada artículo. El encabezado visible no cambia.
- **7 vistas con parámetros canonizadas a `/blog`:** comportamiento esperado para filtros, no requiere corrección.
- **3 metadescripciones cortas** en páginas de privacidad/términos y **2 largas** en artículos existentes; revisar límites y claridad en una actualización editorial posterior.
- **2 saltos de jerarquía de encabezados:** home y `/diagnostico-digital`; corregidos de H4 a H3 sin alterar estilos ni composición.
- **1 página `noindex` dentro del sitemap:** `/politica-privacidad`; corregido en la generación local del sitemap.

La auditoría OpenSEO no ejecutó Lighthouse. Un rastreo nuevo aún devolvió los títulos y descripciones anteriores, por lo que sus avisos parecen venir de una captura desactualizada. Se contrastó el HTML público de producción directamente: muestra los metadatos corregidos descritos abajo.

## Search Console y oportunidad orgánica

La consulta de OpenSEO de los últimos tres meses (8 de septiembre–8 de diciembre de 2026) devolvió 41 combinaciones de consulta/página; todas registraron cero clics en esa muestra. La inspección actual de Search Console marca el artículo sobre leads como “Enviada e indexada” con canonical coincidente; para el calendario indica “Google no reconoce esta URL”. Solicita su indexación desde Inspección de URL después de desplegar los cambios; solicitarla no garantiza indexación.

Los temas de los nuevos artículos se eligieron con investigación de Ubersuggest y revisión de consultas de Search Console para reducir solapamiento con temas ya cubiertos. Ubersuggest estima para Colombia/español 140 búsquedas mensuales y dificultad SEO 16 para “calendario de contenidos para redes sociales”; para “lead calificado”, 50 búsquedas y dificultad 24. Son estimaciones de herramienta, no tráfico garantizado. OpenSEO no aportó métricas adicionales de palabras clave en esta ejecución por límite de créditos del proyecto.

## Publicación e indexación recomendadas

1. Desplegar la compilación que contiene los dos artículos y el sitemap actualizado.
2. Abrir `https://www.roicas.com/sitemap.xml` y confirmar las URL `/blog/calendario-de-contenidos-redes-sociales` y `/blog/lead-calificado-criterios-marketing-ventas`.
3. En Search Console, enviar o actualizar el sitemap si corresponde y usar Inspección de URL → **Solicitar indexación** para cada artículo. Esto solicita rastreo; no garantiza inclusión ni una fecha determinada.
4. Comprobar cada URL en Rich Results Test y volver a inspeccionarla cuando Google la rastree.
5. Verificar GTM con Tag Assistant tras el despliegue y tras aceptar cookies. Confirmar que las etiquetas GA4 están configuradas en el contenedor antes de evaluar eventos.

Google reserva la API de Indexing para páginas `JobPosting` y páginas de transmisiones en directo; no debe usarse para forzar indexación de posts normales. Un sitemap facilita el descubrimiento, no obliga a indexar.

## Seguimiento de correcciones

- Títulos SEO del blog: se eliminó `| Blog ROICAS`; los títulos extensos usan el nuevo campo `seoTitle` de hasta 60 caracteres. El H1 permanece intacto y conserva la redacción editorial.
- Metadescripciones: se amplían las tres descripciones cortas de páginas legales y se recortan las dos descripciones largas de artículos.
- Jerarquía: las tarjetas auxiliares de home y los encabezados del pie de la landing de diagnóstico usan H3 donde corresponde; se conservaron sus estilos.
- Pendientes que requieren comprobación real: añadir enlaces internos a páginas huérfanas no se considera adecuado porque son landings de anuncios acordadas fuera de navegación; el LCP de laboratorio móvil permanece en 3,6 s. La oportunidad de redirecciones de Ubersuggest (estimada en 1,1 s en móvil) requiere inspeccionar la configuración del dominio/hosting antes de cambiarla.

## Comprobación en producción

Vercel muestra el commit `1a1fd11` como despliegue de producción `READY` con el alias `www.roicas.com`. El HTML público de las páginas comprobadas respondió 200 y mostró los nuevos valores:

| Página | Título SEO | Caracteres | Descripción | Caracteres |
|---|---|---:|---|---:|
| Calendario de contenidos | Calendario de contenidos para redes sociales | 44 | Descripción del calendario | 149 |
| Lead calificado | Qué es un lead calificado y cómo definir criterios | 50 | Descripción del artículo | 152 |
| Automatización de WhatsApp | WhatsApp Business: automatización para ventas | 45 | Descripción del artículo | 138 |
| GEO | Qué es GEO y cómo aparecer en respuestas de IA | 46 | Descripción del artículo | 127 |
| Privacidad del diagnóstico | Privacidad del diagnóstico digital \| Roicas | 43 | Descripción actualizada | 122 |
| Privacidad Web Express | Privacidad — Web Express \| Roicas | 33 | Descripción actualizada | 142 |
| Términos Web Express | Términos — Web Express \| Roicas | 31 | Descripción actualizada | 139 |

En el HTML de producción de home y `/diagnostico-digital`, la secuencia de encabezados ya no salta niveles hacia abajo. Esto verifica la corrección aunque OpenSEO aún reporte el resultado previo.

## Verificación local

- `npm run build`: completó correctamente, generó HTML estático para 29 páginas y 404.
- `npm run check:seo`: completó correctamente; verificó HTML, títulos únicos, canonical, metadatos, JSON-LD, sitemap, imagen y 404.
- No se ejecutó una medición real de Core Web Vitals ni validación de Tag Assistant. El rastreo público actualizado previo a estas correcciones no sustituye una nueva inspección después del próximo despliegue.

## Fuentes de referencia

- [Google Indexing API: páginas elegibles](https://developers.google.com/search/apis/indexing-api/v3/quickstart)
- [Search Console: inspeccionar y solicitar indexación de una URL](https://support.google.com/webmasters/answer/12482179)
- [Google Tag: configurar el estado de consentimiento](https://developers.google.com/tag-platform/security/guides/consent)
- [OpenSEO: rastreo público de `roicas.com`](https://www.roicas.com/)
