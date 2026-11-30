# GEEK — Versión de presentación empresarial

## Alcance y recuperación

Trabajo sobre el frontend existente, sin reconstrucción ni cambios a `backend/` o `database/`. Rama `feat/presentacion-empresarial`. Punto de recuperación anterior: `cbf3f7a`.

No se ha etiquetado una versión estable ni publicado el sitio. Esta entrega es una presentación local con integraciones pendientes explícitas.

## Fuentes inspeccionadas

- https://geek.bo/ — acceso directo HTTP correcto; contenido, navegación, misión, tres pilares, formularios, testimonios y recursos.
- https://geek.bo/catalogo.html?region=bo — acceso directo correcto. Sus cinco rutas `#/servicios/...` se generan desde https://geek.bo/servicios.json, recuperado completo.
- https://geek.bo/js/catalogo_i18n.js?v=19.6 — descripciones de tarjetas y traducciones españolas de fichas, contrastadas con el JSON.
- https://geek.bo/resenas.html — página accesible; el listado requiere API pública.
- https://gos.geek.bo/api/public-reviews/?site=geek-bo&page=1&limit=100&lang=es — devolvió HTTP 503 durante la revisión. No fue posible recuperar testimonios adicionales ni su paginación. No se conecta esta API al frontend de presentación.
- https://www.micoca-cola.bo/ — la herramienta web devolvió HTTP 403; no se utilizó contenido ni identidad de esa marca.
- `docs/referencias/` — no disponible en el entorno durante esta tarea. Se conserva la transcripción previa de las fotografías del tríptico adjuntas por el usuario. No se afirma haber vuelto a inspeccionar los originales locales.

Las copias documentales disponibles están en `docs/fuentes/`. HTML y JavaScript son evidencia de la web original: no se importan, ejecutan ni distribuyen como lógica de la aplicación. Las fuentes oficiales deben revisarse de nuevo antes de producción para detectar cambios posteriores.

## Matriz de conservación de contenido

| Fuente | Contenido conservado | Ubicación |
| --- | --- | --- |
| Portada oficial | Mensaje de crecimiento, estrategia, gestión y transformación digital | Hero |
| Portada oficial | Tres pilares, áreas de apoyo y objetivo de crecimiento | Indicadores del Hero; se muestran las cinco áreas identificadas, sin convertirlas en cifras de resultados |
| Portada oficial | Cinco descripciones de servicios | Detalles expandibles de cada tarjeta |
| Catálogo HTML y traducciones | Descripciones de tarjetas | Detalles de servicios |
| `servicios.json` | Cinco descripciones cortas y largas y todas las actividades | `frontend/src/data/catalog.json`, tarjetas y detalles |
| Tríptico transcrito | Actividades adicionales de las cinco áreas | Bloque «También te acompañamos en» |
| Portada oficial | Misión «Construir Éxito Digital en Equipo», presentación y tres pilares | Nosotros |
| Portada oficial | Crecimiento del cliente; acompaña, conecta y mide; diagnóstico, ventas, procesos, contenido, web, automatización y medición | Nosotros |
| Tríptico transcrito | Consultorio Digital y TecnoClínica; ampliación anunciada como futura | Canal Digital |
| Tríptico transcrito | Coaching Ejecutivo, de Negocios y de Vida y todos sus temas | Coaching |
| Portada oficial | Dr. Luis Paredes, Julia Ramirez y María Gomez: nombres, roles, textos y puntuaciones originales | Reseñas; JSON extraído del HTML, sin reescribir testimonios |
| Portada oficial | Foto, puntuación, comentario, contacto y consentimiento para reseñas | Formulario de borrador; verificación pendiente |
| Portada oficial | Calendario, datos, servicio, comentario y canal de contacto | Agenda; preferencia sin disponibilidad real |
| Catálogo y portada | Selección de servicios y datos para cotización | Cotización |
| Web oficial y tríptico | Teléfono, correo, contacto y redes sociales | Contacto y Footer |
| Recursos oficiales | Logotipos normal y blanco, favicon, portada, cinco imágenes de servicios y tres avatares | `frontend/public/assets/geek/` |

Los beneficios de servicios se redactan a partir de los objetivos expresados en las descripciones oficiales. No representan garantías, métricas o resultados nuevos. No se añadió visión institucional porque no está confirmada.

## Cifras y datos pendientes de validación

La portada original publica: «El 98% de nuestros clientes repiten sus proyectos con nosotros. Tu satisfacción es nuestra métrica más importante» (ver copia `fuentes/inicio.html`, bloque de reseñas). Se conserva aquí como referencia documental, **pendiente de respaldo empresarial antes de producción**; no se presenta como indicador validado en la nueva portada.

Los tres testimonios y sus imágenes se presentan con un aviso visible de validación pendiente. Confirmar identidad, consentimiento, autenticidad y autorización de publicación antes de producción. La recuperación de un recurso público no prueba esos extremos.

El teléfono `+591 67540115` coincide con la web y el tríptico. El correo `info@geek.bo` proviene del tríptico transcrito. Confirmar vigencia. La dirección se conserva como lectura pendiente: «Edif. ALTURA, piso 6, oficina 6G»; no se publica como dirección completa porque faltan confirmación, calle y ciudad.

## Funcionalidad y límites de la demostración

- Navegación interna, menú móvil con Escape, detalles de servicios y enlaces a cada área.
- Lista compartida de cotización: añadir, quitar, vaciar y contador. Estado en memoria; se reinicia al recargar, sin guardar datos personales.
- Agenda: mes anterior/siguiente, fecha basada en `America/La_Paz`, bloqueo de días pasados y selección de fecha. El usuario propone una hora; no se inventan horarios de atención ni cupos.
- Consulta y cotización: campos y consentimiento con validación HTML; canal WhatsApp o correo. «Preparar mensaje» genera una vista previa y un enlace manual. Ningún dato se envía automáticamente, ni se declara guardado o reservado. Editar el formulario invalida el mensaje preparado.
- Reseñas: formulario con foto JPG/PNG/WEBP hasta 5 MB, puntuación de 1 a 5, texto de 15 a 500 caracteres, canal y consentimiento. Vista previa local; no se sube la foto, no se publica y no se simulan códigos ni verificaciones.
- Contacto: se conserva el formulario visual existente con envío deshabilitado, además de WhatsApp, correo, teléfono, Facebook e Instagram.
- Enlaces al catálogo y archivo de reseñas originales. Las variantes regionales/idiomas, el asistente y la experiencia original siguen accesibles mediante enlaces al sitio actual; no equivalen a integraciones locales ni se garantiza su disponibilidad.
- El cambio de tema, traducciones locales, asistente/voz, disponibilidad real, verificaciones por correo/WhatsApp, publicación y moderación de reseñas, persistencia, reservas, notificaciones y gestión interna quedan pendientes de desarrollo/integración. No se eliminó una implementación local de estas capacidades: no existía en el frontend anterior.

## Organización de cambios

Se amplían `Hero`, `Services`, `About`, `DigitalChannel`, `Contact`, `Header`, `Footer` y `Brand`. Se conservan Coaching, estilos base y componentes compartidos. Se añaden `Reviews`, `Booking`, `Quotation`, componentes de aviso y canal, compositor manual de mensajes y módulos independientes en `features/quotes`, `features/booking` y `features/reviews`.

Los estilos nuevos están separados en `presentation.css` y `forms.css`; se reutilizan las variables de identidad de `tokens.css`. Los datos de catálogo y reseñas están separados de la interfaz. No se agregaron dependencias de producción.

## Comprobación y ejecución

Desde `frontend/`: `npm.cmd run build`, `npm.cmd test` y `npm.cmd run dev`. Ver `README.md` para instrucciones. La suite comprueba contenido oficial, navegación, estados compartidos, mensajes manuales, borrador local, recursos, ausencia de peticiones de escritura en las interacciones de prueba y zona horaria de Bolivia. Las capturas se generan por sección para evitar capturas móviles excesivamente altas y para esperar la carga de imágenes diferidas.

Resultados finales:

- `npm.cmd run build`: correcto, sin errores de TypeScript; JavaScript 276,18 kB (84,38 kB gzip) y CSS 33,79 kB (7,79 kB gzip).
- `npm.cmd test`: 14 pruebas correctas en Microsoft Edge. Se conservan las pruebas anteriores y se añaden los recorridos nuevos.
- Revisión de capturas de portada, servicios, reseñas, calendario, cotización y contacto en escritorio y móvil. Sin desbordamiento horizontal en 360, 390, 768, 1024 y 1440 píxeles.
- `npm.cmd run preview -- --port 4173 --strictPort`: arranque correcto; HTTP 200 en portada compilada, JavaScript y logotipo oficial.
- Backend, database, `AGENTS.md` y archivos de dependencias sin modificaciones.

Incidencias corregidas durante la revisión: lectura de JSON en el ejecutor de pruebas Node, selectores de etiquetas con texto auxiliar, capturas contaminadas por la cabecera fija, conservación de datos al cambiar fecha e invalidación del mensaje preparado al cambiar servicios o preferencias. No se desactivaron pruebas ni validaciones.
