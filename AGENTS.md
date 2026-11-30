# GEEK — Reglas permanentes de arquitectura y mantenimiento

Estas instrucciones se aplican a todas las futuras modificaciones de este repositorio. Antes de trabajar, leer este archivo y cualquier instrucción más específica del módulo afectado. Las solicitudes explícitas del usuario tienen prioridad; si una solicitud implica una excepción, explicar su alcance y documentarla.

## Arquitectura obligatoria

- **Frontend:** React, TypeScript, Vite y estilos reutilizables. Responsable de presentación, navegación, interacción y consumo de la API.
- **Backend:** Java, Spring Boot y API REST. Responsable de reglas de negocio, validación del servidor, autorización cuando se implemente, integraciones y acceso a datos.
- **Database:** PostgreSQL. Su estructura se gestiona mediante migraciones versionadas, aplicadas desde el backend o herramientas de migración; nunca desde componentes de React.
- Nunca mezclar código frontend y backend. El frontend no accede directamente a PostgreSQL ni contiene credenciales, secretos o lógica exclusiva del servidor.
- La comunicación entre frontend y backend se realiza mediante contratos de API explícitos. Los cambios incompatibles deben analizar y coordinar a sus consumidores.
- Mantener dependencias, configuración, pruebas y compilaciones independientes para cada módulo.

### Estructura actual y evolución

El frontend está aislado en `frontend/`: contiene `src/`, `public/`, `tests/`, `package.json`, `package-lock.json` y sus configuraciones. La raíz conserva la documentación y las reglas comunes. `backend/` y `database/` están reservados, sin implementación.

La estructura del repositorio es:

```text
frontend/    React, TypeScript, Vite y pruebas de interfaz
backend/     Java, Spring Boot, API REST y pruebas de servidor
database/    Documentación, recursos y migraciones de PostgreSQL
docs/        Documentación transversal y referencias empresariales
```

La ubicación ejecutable de las migraciones se definirá al incorporar el backend: puede ser `backend/src/main/resources/db/migration/` si se utiliza Flyway. Mantener una única fuente de migraciones, sin duplicarlas en `database/`.

La estructura objetivo no autoriza a crear backend, base de datos, autenticación ni a trasladar el frontend durante una tarea ajena a esos cambios.

## Reglas de mantenimiento

1. Nunca mezclar código frontend y backend.
2. Nunca modificar archivos de otros módulos sin necesidad justificada. Si es imprescindible, explicar la dependencia y limitar el alcance.
3. Antes de cada cambio, identificar los archivos afectados, revisar su implementación y comprobar el estado de Git.
4. Mantener componentes y servicios independientes, con responsabilidades claras. Reutilizar lo existente y evitar duplicaciones.
5. No eliminar funcionalidades existentes sin autorización explícita del usuario.
6. Ejecutar las pruebas correspondientes después de cada modificación lógica. No desactivar pruebas para ocultar errores.
7. Ejecutar las compilaciones correspondientes para detectar errores antes de considerar terminado un cambio de código.
8. Mantener Git actualizado con cambios organizados y commits centrados en un único propósito.
9. No modificar estructuras de base de datos sin migraciones versionadas. No editar migraciones ya aplicadas: añadir una nueva.
10. Documentar los cambios importantes: arquitectura, contratos, configuración, comandos de ejecución, migraciones y decisiones que afecten al mantenimiento.
11. Si un cambio puede afectar otras funcionalidades, analizar primero sus dependencias y ampliar las comprobaciones a las partes afectadas.
12. No sobrescribir código funcional innecesariamente. Conservar cambios del usuario y evitar refactorizaciones no relacionadas.

## Flujo de trabajo obligatorio

### Antes de modificar

- Revisar `git status`, rama actual y cambios pendientes. No incorporar cambios ajenos al commit de la tarea.
- Identificar módulos, archivos, componentes reutilizables, consumidores y posibles efectos secundarios.
- Explicar de forma breve qué se modificará y con qué finalidad.
- Para cambios grandes, destructivos o que afecten datos, explicar riesgos y solicitar autorización antes de ejecutarlos. Una autorización explícita ya concedida para el mismo alcance no se solicita otra vez.

### Durante la implementación

- Trabajar por etapas y realizar cambios pequeños, revisables y reversibles.
- Centralizar colores, tipografías, espaciados y estilos compartidos; separar contenido y presentación.
- No inventar información empresarial, testimonios, métricas ni datos de contacto. Identificar los recursos provisionales.
- No simular envíos, persistencia o integraciones todavía inexistentes.
- No incluir secretos, archivos `.env` privados, datos personales de producción, dependencias instaladas ni artefactos de compilación en Git.

### Verificación y entrega

- Frontend actual: ejecutar `npm.cmd install`, `npm.cmd run build` y `npm.cmd test` desde `frontend/` en PowerShell. Iniciar con `npm.cmd run dev` desde esa misma carpeta. En otros entornos puede usarse `npm`. Las pruebas actuales utilizan Microsoft Edge según `frontend/playwright.config.ts`.
- Para cambios visuales, revisar navegación, teclado, formularios y tamaños de pantalla afectados; respetar movimiento reducido.
- Al existir backend, usar su wrapper Maven o Gradle para pruebas y compilación según la configuración real del módulo.
- Para migraciones, comprobar aplicación sobre una base de pruebas, compatibilidad y procedimiento de recuperación antes de ejecutarlas sobre datos reales.
- Para cambios exclusivamente documentales, revisar contenido, enlaces, coherencia con el repositorio y `git diff --check`. No es necesario recompilar ni ejecutar pruebas de aplicación si no cambian código, configuración ejecutable o contratos. Declarar esta razón en la entrega.
- Si una comprobación falla o no puede ejecutarse, informar el motivo y el alcance no verificado; no presentar la tarea como validada por completo.
- Al finalizar, informar qué cambió, archivos afectados, pruebas ejecutadas, forma de probarlo y pendientes.

## Estrategia de ramas Git

- **Rama estable:** actualmente `master`. Debe recibir únicamente cambios revisados y verificados. No renombrarla ni cambiar la rama predeterminada sin una tarea explícita.
- Crear ramas cortas desde la referencia adecuada: `feat/<tema>`, `fix/<tema>`, `docs/<tema>`, `refactor/<tema>` o `chore/<tema>`.
- Si ya se está en una rama de la misma tarea, continuar en ella. No cambiar de rama con cambios ajenos pendientes ni ocultarlos mediante stash sin autorización.
- Una tarea debe producir commits pequeños y coherentes, por ejemplo `feat: ...`, `fix: ...` o `docs: ...`. Añadir al staging únicamente los archivos de la tarea.
- Antes de integrar, revisar el diff completo y ejecutar las comprobaciones pertinentes. Utilizar pull request cuando exista un remoto y ese flujo esté disponible.
- Crear commits locales está permitido como parte del historial solicitado. No hacer push, fusionar a la rama estable ni publicar una versión sin que el alcance de la tarea lo autorice.
- No usar `push --force`, `reset --hard`, limpieza destructiva ni reescritura de historial compartido sin autorización explícita.
- No crear una rama `develop` permanente por defecto; añadirla solo si el flujo del equipo la necesita.

## Puntos de recuperación

- Antes de un cambio de alcance significativo, identificar y registrar el SHA del último commit verificado.
- Si se necesita conservar una referencia adicional antes de una operación compleja, crear una rama `backup/<tema>-<fecha>` que apunte a ese commit. Una rama no conserva cambios sin commit: no afirmar lo contrario.
- Conservar trabajo pendiente antes de operaciones arriesgadas mediante commits expresamente acotados a la tarea; no incluir trabajo ajeno automáticamente.
- Para deshacer cambios ya integrados, preferir `git revert <sha>` en una rama de corrección, revisar el resultado y volver a verificar. Esto conserva el historial.
- Para inspeccionar una versión anterior, usar un checkout aislado o worktree cuando sea posible. No sobrescribir el directorio activo del usuario.
- Git recupera código y migraciones, pero no restaura por sí mismo datos de PostgreSQL. Antes de cambios de datos autorizados, establecer copia de seguridad y restauración comprobables según el entorno.

## Versiones estables

- Utilizar etiquetas anotadas `vMAJOR.MINOR.PATCH` en commits revisados de la rama estable, con notas de versión y comprobaciones registradas.
- `PATCH`: correcciones compatibles. `MINOR`: funcionalidades compatibles. `MAJOR`: cambios incompatibles. Durante la fase inicial se permiten versiones `0.x.y`; documentar expresamente cualquier incompatibilidad.
- Las versiones de revisión pueden usar sufijos como `v0.1.0-rc.1`; no confundir una compilación exitosa con una versión aprobada.
- No declarar estable, etiquetar ni publicar automáticamente una entrega solo por finalizar una tarea. Requiere revisión y autorización para esa versión.
- No mover ni reutilizar etiquetas publicadas. Ante un defecto, crear una corrección y una versión nueva.
- Mantener `CHANGELOG.md` al preparar la primera versión etiquetada y actualizarlo en las siguientes: cambios, compatibilidad, migraciones y limitaciones conocidas.
- Conservar `package-lock.json` y los archivos equivalentes del backend para instalaciones reproducibles. Eliminar de Git los artefactos generados no sustituye documentar cómo reconstruirlos.

## Alcance de estas reglas

Este archivo establece el procedimiento de trabajo; no configura protección de ramas, CI, copias de seguridad automáticas ni despliegues. Esas capacidades requieren tareas específicas. Toda modificación futura debe respetar estas reglas y el alcance autorizado por el usuario.
