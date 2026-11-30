# Reorganización del frontend

## Alcance

Separar la aplicación existente en `frontend/` sin reconstruirla ni modificar su diseño, contenido o funcionalidades. Se conservan `AGENTS.md`, `.gitignore`, `README.md` y el historial Git en la raíz.

Punto de recuperación anterior: `f58e675`. Rama de trabajo: `refactor/separar-frontend`.

## Archivos trasladados

- `src/`: todos los componentes, secciones, datos y estilos.
- `public/`: todos los recursos existentes.
- `tests/`: pruebas existentes.
- `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json` y `playwright.config.ts`.
- Artefactos locales no versionados existentes: `node_modules/`, `dist/`, `test-results/` y `tsconfig.tsbuildinfo`. Se trasladaron sin eliminarlos; siguen ignorados por Git.

Las rutas relativas de Vite, TypeScript, los imports de React y la entrada `/src/main.tsx` siguen siendo válidas porque la raíz de ejecución es ahora `frontend/`. No es necesario introducir rutas `../frontend` ni cambiar el prefijo público del sitio.

## Documentación y límites

Se actualizan los comandos de la raíz y las reglas de mantenimiento. Se reservan `backend/` y `database/` mediante documentación; no hay desarrollo de servidor ni configuración de PostgreSQL. La carpeta física `C:\13 GEEK` conserva su nombre.

## Comprobaciones

Desde `frontend/`: instalar dependencias con `npm.cmd install`, compilar con `npm.cmd run build`, ejecutar `npm.cmd test` y verificar una respuesta HTTP correcta al iniciar `npm.cmd run dev`. Comparar el contenido trasladado con el commit anterior para confirmar la integridad de los archivos.

Resultados de la ejecución:

- `npm.cmd install --prefer-offline --fetch-retries=0`: correcto, dependencias actualizadas respecto al lockfile y sin vulnerabilidades reportadas; sin cambios en `package.json` ni `package-lock.json`.
- `npm.cmd run build`: correcto; TypeScript y Vite compilan desde `frontend/`.
- `npm.cmd test`: seis pruebas correctas, incluida navegación y tamaños 360, 390, 768, 1024 y 1440 píxeles.
- `npm.cmd run dev -- --port 5173 --strictPort`: Vite inicia correctamente desde `frontend/`.
- Comparación de hashes contra `f58e675`: los 24 archivos trasladados conservan exactamente su contenido versionado.
- `.gitignore`: excluye correctamente dependencias, compilaciones y resultados de pruebas dentro de `frontend/`.
