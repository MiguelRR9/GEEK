# GEEK-PLATFORM

Plataforma GEEK con módulos separados. El frontend de presentación empresarial utiliza React, TypeScript y Vite. Backend (Java y Spring Boot) y database (PostgreSQL) están reservados, sin implementación.

## Requisitos y ejecución

Node.js 22 y npm. En PowerShell, si se bloquea npm.ps1, utilizar npm.cmd:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Abrir la URL que imprime Vite (normalmente http://127.0.0.1:5173).

Desde `frontend/`:

```powershell
npm.cmd run build
npm.cmd run preview
```

## Verificación

Desde `frontend/`:

```powershell
npm.cmd test
```

Las pruebas usan Microsoft Edge instalado en Windows. Para otro navegador, ajustar `channel` en `frontend/playwright.config.ts`. Comprueban enlaces internos, catálogo, testimonios originales, tarjetas, menú móvil, lista de cotización, mensajes manuales, borrador de reseñas, calendario con hora de Bolivia, recursos gráficos y ausencia de desbordamiento en 360, 390, 768, 1024 y 1440 píxeles. Capturas por sección en `frontend/test-results/` (no versionadas).

## Organización

```text
GEEK-PLATFORM/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── tests/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── playwright.config.ts
├── backend/
├── database/
├── docs/
├── AGENTS.md
├── .gitignore
└── README.md
```

La carpeta física del repositorio sigue siendo `C:\13 GEEK`; no es necesario renombrarla. `GEEK-PLATFORM` es el nombre documental de la plataforma.

Rutas dentro de `frontend/`:

- `src/components/`: cabecera, pie, logotipo oficial, títulos y controles reutilizables.
- `src/sections/`: Hero, Services, About, DigitalChannel, Coaching, Reviews, Booking, Quotation y Contact.
- `src/data/content.ts`: servicios, coaching, navegación y contacto.
- `src/styles/tokens.css`: variables de identidad, fuentes, colores y medidas.
- `src/styles/global.css`: componentes visuales compartidos y navegación.
- `src/styles/sections.css`: composición de secciones y adaptación responsive.
- `public/assets/`: destino para recursos oficiales.
- `tests/`: comprobaciones de navegación, interacción y tamaños de pantalla.
- `src/features/`: módulos de cotización, calendario y borrador de reseñas.
- `src/components/RequestComposer.tsx`: preparación manual de consultas por WhatsApp o correo, sin peticiones de escritura.
- `src/data/catalog.json` y `reviews.json`: contenido oficial conservado.
- `src/styles/presentation.css` y `forms.css`: presentación empresarial y formularios reutilizables.

Las reglas comunes están en `AGENTS.md`; el registro de reorganización, en `docs/reorganizacion-frontend.md`. Vite, TypeScript y Playwright resuelven sus rutas desde `frontend/`. No se modificaron componentes, contenido ni estilos al reorganizar.

## Fuentes y límites

Contenido basado en la página oficial, el catálogo completo y la transcripción previa de las fotografías del tríptico adjuntas en la conversación. Teléfono contrastado con la página actual de GEEK. No estaba disponible la carpeta `docs/referencias/` durante esta etapa. Dirección omitida hasta confirmar su lectura y vigencia. La misión procede de la web oficial; no se inventa una visión. Las cifras sin respaldo se conservan documentalmente y los testimonios originales tienen un aviso visible de validación pendiente.

Se incorporan los logotipos, fotografías de servicios, portada, favicon y avatares publicados por GEEK. Canal Digital y Nosotros conservan composiciones ilustrativas. Confirmar derechos, consentimiento y vigencia antes de producción. El contenido oficial, la cifra del 98% pendiente de respaldo y los límites de acceso están documentados en [docs/presentacion-empresarial.md](docs/presentacion-empresarial.md), con copias de fuentes en `docs/fuentes/`.

El formulario de contacto conserva el envío deshabilitado. Agenda y cotización preparan un mensaje revisable para abrir manualmente WhatsApp o la aplicación de correo; no reservan, envían ni guardan solicitudes. El formulario de reseñas muestra un borrador local, sin subir fotos ni publicar. Los datos personales no se persisten. Las reseñas originales están identificadas como pendientes de validación empresarial.

## Pendientes

Confirmación de datos y testimonios, originales locales del tríptico, identidad gráfica de programas, disponibilidad real y reservas, verificación por WhatsApp/correo, persistencia, publicación de reseñas, asistente, traducciones y temas locales. Los accesos al sitio original siguen disponibles. Sin autenticación, Spring Boot ni PostgreSQL en esta etapa.
