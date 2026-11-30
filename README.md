# GEEK — Frontend visual, etapa 1

React + TypeScript + Vite. Proyecto local, sin backend ni base de datos.

## Requisitos y ejecución

Node.js 22 y npm. En PowerShell, si se bloquea npm.ps1, utilizar npm.cmd:

```powershell
npm.cmd install
npm.cmd run dev
```

Abrir la URL que imprime Vite (normalmente http://127.0.0.1:5173).

```powershell
npm.cmd run build
npm.cmd run preview
```

## Verificación

```powershell
npm.cmd test
```

Las pruebas usan Microsoft Edge instalado en Windows. Para otro navegador, ajustar `channel` en `playwright.config.ts`. Comprueban enlaces internos, tarjetas desplegables, menú móvil, formulario deshabilitado y ausencia de desbordamiento en 360, 390, 768, 1024 y 1440 píxeles. Capturas locales en `test-results/` (no versionadas).

## Organización

- `src/components/`: cabecera, pie, identificación provisional de marca y títulos reutilizables.
- `src/sections/`: Hero, Services, DigitalChannel, Coaching, About y Contact.
- `src/data/content.ts`: servicios, coaching, navegación y contacto.
- `src/styles/tokens.css`: variables de identidad, fuentes, colores y medidas.
- `src/styles/global.css`: componentes visuales compartidos y navegación.
- `src/styles/sections.css`: composición de secciones y adaptación responsive.
- `public/assets/`: destino para recursos oficiales.
- `tests/`: comprobaciones de navegación, interacción y tamaños de pantalla.

## Fuentes y límites

Contenido basado en las fotografías del tríptico adjuntas en la conversación. Teléfono contrastado con la página actual de GEEK. No estaba disponible la carpeta docs/referencias al comenzar esta etapa. Dirección omitida hasta confirmar su lectura y vigencia. No se publican misión, visión, estadísticas o testimonios no verificados.

El nombre tipográfico GEEK es un espacio provisional expresamente identificado, no el logotipo original. Hero, Canal Digital y Nosotros usan composiciones ilustrativas originales. Sustituirlas o complementarlas con recursos autorizados cuando estén disponibles.

El formulario permite revisar campos, pero su envío está deshabilitado y no persiste datos. WhatsApp, teléfono y correo son accesos directos reales; este frontend no envía mensajes automáticamente.

## Pendientes

Logotipo y fotografías originales, confirmación de datos vigentes, integración futura de formulario/API, agenda, cotizaciones y reseñas. Sin autenticación, Spring Boot ni PostgreSQL en esta etapa.
