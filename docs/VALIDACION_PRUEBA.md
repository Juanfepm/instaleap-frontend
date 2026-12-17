# Validación de alcance de la prueba técnica

**Planeación visual, capa de datos y base de la demo — 17 de diciembre de 2026**

Se compara el workspace y la propuesta con el PDF de Instaleap. No equivale
a la entrega final ni certifica que funcionen componentes todavía sin código.

- **Verificado:** existe y se comprobó en el workspace.
- **Planificado:** aparece en el diseño/prototipo o la arquitectura, pero aún no
  se implementó en Angular.
- **Pendiente:** requiere programación, documentación o una prueba real.
- **Parcial:** una parte ya se implementó y otra permanece pendiente.

## 1. Configuración y organización

| Requisito | Estado | Evidencia / trabajo pendiente |
| --- | --- | --- |
| Angular 17 o superior | Verificado | Angular 21.2; ambos proyectos compilan. |
| TypeScript en modo estricto | Verificado | `tsconfig.json`: strict y strictTemplates habilitados. |
| Tailwind CSS v3 | Verificado | Dependencia v3; configuración con plantillas de ambos proyectos. |
| Workspace con una librería y una aplicación demo | Verificado | `projects/ui-lib` y `projects/demo-app`; se compilan por separado y mediante `npm run build`. |
| Componentes standalone, OnPush, Signal APIs | Parcial | AppComponent, Button, Card y Select son standalone/OnPush; Select incorpora model(). Table aún falta. |
| Prefijo consistente, exportación pública, uso de la librería como paquete | Parcial | Button, Card y Select se exportan en `public-api.ts` y se importan desde `ui-lib`, cuyo alias apunta a dist. Falta Table. |
| Tipado estricto, no any y contratos públicos documentados | Parcial | Modelos de la API y métodos/signals del servicio definidos y documentados; falta completar los contratos de ui-lib. |

## 2. Componentes obligatorios

Los cuatro componentes se diseñarán independientemente de Rick and Morty;
la demo decidirá qué datos, imágenes y columnas mostrar. Los nombres de los
contratos exigidos conservan el inglés.

| Componente | Contrato por implementar | Estado |
| --- | --- | --- |
| Button | `label: string`, `variant: 'primary' \| 'secondary' \| 'danger'`, `size: 'sm' \| 'md' \| 'lg'`, `disabled`, `loading`; output `clicked: void`, no emitir si está disabled/loading y mostrar spinner inline. | Verificado en compilación y lógica; falta revisión visual |
| Card | `title`, `subtitle: string \| null`, `elevation: 'flat' \| 'raised' \| 'outlined'`; output `headerClicked: void` y proyección mediante ng-content. | Implementado |
| Select | `options` con objetos label/value, `label`, `placeholder`, `loading`, `disabled`; model `value: string \| null`, output `selectionChange` con el objeto de opción seleccionado. | Implementado |
| Table | `columns: TableColumn[]` (key/header), `rows: T[]` genéricas, `loading` con skeleton, `emptyMessage`, `errorMessage: string \| null`; output `actionTriggered` con `{ action: 'view' \| 'delete', row: T }`. | Planificado |

More es solamente la representación móvil de la acción view. La tabla
emitirá ambos tipos de acción sin aplicar reglas de negocio. El componente
padre decidirá si abre una ficha o la confirmación. La librería no debe
contener llamadas HTTP ni lógica específica de la serie.

## 3. Demo e integración de datos

| Requisito | Estado | Comparación con la propuesta |
| --- | --- | --- |
| Characters por defecto al iniciar | Verificado en capa de datos | El servicio inicia con character; app.config.ts dispara la consulta. Falta integrar y comprobar la pantalla Angular. |
| Seleccionar Characters, Locations o Episodes | Parcial | El selector Resource usa ui-select y cambia el título con signals locales. El servicio consulta el recurso nuevo y reinicia filtro/página; falta conectar ambos. |
| Filtrar por Alive, Dead o Unknown | Parcial | Status usa ui-select; se reinicia y deshabilita al salir de Characters en la demo. Consultas HTTP con status verificadas; falta conectar el selector al servicio. |
| Consumir la API pública con peticiones según recurso y filtro | Verificado | El servicio usa HttpClient; se comprobaron los tres endpoints, tres estados y paginación con respuestas reales mediante FetchBackend. Falta validación en navegador. |
| Estado manejado en un servicio con signals | Verificado en capa de datos | RecursosService gestiona datos, recurso, filtro, carga, error y paginación con signals. La interfaz aún no los consume. |
| Mostrar los datos en una tabla genérica | Planificado | Tres columnas en móvil: foto/nombre, Details y Actions; en escritorio se separan los campos. El PDF exige tabla, pero no una distribución fija de todas las columnas. |
| Ver un registro usando una Card | Planificado | Mockups y prototipo muestran modal de detalle; la app final deberá mostrar **todos** los campos, incluidas listas, URLs y metadatos. |
| Emitir acción de eliminación con el registro | Planificado | La tabla emitirá delete; la demo presenta confirmación explícita. Retirar el registro de los datos locales es opcional, no es una eliminación remota. |
| Feedback de carga, vacío, error y confirmación | Parcial | Los signals de carga, vacío y error se probaron en el servicio. Falta conectarlos a los componentes y desarrollar la confirmación de eliminación. |

## 4. Cierre de planeación visual

| Elemento | Estado | Evidencia |
| --- | --- | --- |
| Maquetación semántica vacía | Verificado | [maquetacion.html](mockups/maquetacion.html), IDs estructurales y contenedor de registros. |
| Prototipo interactivo aislado | Verificado | [prototipo-visual.html](mockups/prototipo-visual.html); filtros, detalle, estados y confirmación con datos de muestra. |
| Diseño Mobile First | Verificado en referencia estática | [Diez vistas móviles](mockups/revision-movil.png) de 390 × 844 px; [diez mockups HD](mockups/hd/) a 1280 × 720 px. La validación responsive del navegador real queda pendiente. |
| Más información en móvil | Verificado en referencias | Characters: foto/nombre, Status, Species; Locations: dummy/nombre, Type, Dimension; Episodes: dummy/nombre, Episode, Air date, Characters count. |
| Indicador de más datos | Verificado en referencias | More con tres puntos en móvil, ojo View en escritorio; pulsar abre detalle. Botones de 44 px. |
| Filtros y encabezado fijos | Verificado en estructura CSS | Solo el contenedor de tabla permite scroll de registros; encabezado de tabla sticky. Probar alturas reales, zoom y teclado en la app. |
| Sistema de diseño | Verificado | [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md), medidas, paleta, tokens propuestos, fuentes, iconografía y estados. No se han aplicado variables globales Angular. |
| Recursos visuales | Verificado | Fondo, título, tres dummies y cinco TTF con sus licencias; los 13 archivos de assets se copiaron a dist con hashes SHA-256 idénticos. Las fotos reales de muestra de la API aparecen integradas en los PNG de referencia. |

### Comprobaciones ejecutadas

- `npm run build`: ui-lib y demo-app compilaron correctamente.
- `node docs/mockups/comprobar-maqueta.cjs`: después de instalar las
  dependencias, comprueba HTML, IDs, rutas de imágenes y fuentes, CSS,
  breakpoints y lógica de filtros, cambio de recurso, carga, vacío, error,
  detalle y confirmación/eliminación local mediante DOM simulado.
- Revisión visual de las composiciones móviles y HD; no son capturas de una
  página Angular. No se logró obtener una captura fiable del prototipo
  en navegador real desde el entorno de asistencia.

## 5. Documentación y entrega

| Requisito | Estado | Siguiente paso |
| --- | --- | --- |
| README con instrucciones de instalación y ejecución | Verificado | Instrucciones básicas y enlaces de planeación; actualizar al finalizar. |
| README con explicación de arquitectura y uso de componentes | Planificado | Añadir tablas de inputs/outputs y ejemplos después de implementar. |
| JSDoc de APIs públicas | Pendiente | Parámetros y comportamiento de componentes, tipos y métodos públicos. |
| Uso de IA y decisiones | Verificado hasta esta fase | `PROMPT_HISTORY.txt` (prompts aprobados 001–011) y `DEVELOPMENT_LOG.md`; seguir registrando únicamente prompts autorizados. |
| Repositorio remoto con código y entregables | Parcial | La rama local está sincronizada con origin/main para el cierre visual; los nuevos cambios de la capa de datos esperan aprobación antes del commit. |
| Video de explicación/demostración | Pendiente | Grabar solo cuando funcione la demo y el candidato pueda explicar la arquitectura. |
| Pruebas de la librería y validación de integración | Pendiente | Verificar inputs, outputs, loading/error/empty, filtros, formularios, detalle, confirmación y accesibilidad. Las pruebas sugeridas, Storybook, publicación o despliegue son mejoras opcionales, no sustituyen lo obligatorio. |

## Conclusión

La propuesta satisface el alcance **visual** solicitado: interfaz de tabla,
dos selectores, tres recursos, cuatro estados y detalle. No se añade
un carrusel, reproductor ni pantalla de inicio ajenos a la prueba. La
arquitectura inicial cumple las versiones y estructura. Lo siguiente
es desarrollar la librería genérica, exportar sus contratos y conectar
la demo con el servicio de datos ya implementado; después validar y
documentar la entrega completa.


## 6. Validación de la capa de datos

- Consultas reales del 17 de diciembre de 2026: Characters (826 registros),
  Locations (126), Episodes (51); Alive (439), Dead (287), Unknown (100).
  Son los totales observados en la API en el momento de las pruebas, no
  valores fijos del código.
- Cinco pruebas pasaron: cuatro pruebas controladas con HttpClient y una
  prueba de integración externa mediante HttpClient y FetchBackend. Esta
  última valida los tres recursos, tres filtros y una segunda página.
- Una petición con Origin http://localhost:4200 respondió HTTP 200 con Access-Control-Allow-Origin: *. La prueba en navegador real permanece pendiente.
- El análisis de TypeScript estricto sin emitir código pasó. Se verificó
  la compilación de ui-lib, pero la ejecución de build completa de la demo
  no pudo confirmarse por una restricción del entorno de asistencia sobre
  una posible conexión de telemetría. Repetir `npm run build` localmente.
- No se implementó ni modificó la UI visual de Angular en esta fase:
  debe conectarse al servicio y comprobarse en el navegador posteriormente.


## 7. Implementación de la base visual

| Elemento | Estado | Evidencia |
| --- | --- | --- |
| Variables y tema Tailwind v3 | Verificado | Tokens semánticos en styles.css y referencias en tailwind.config.js; CSS generado correctamente. |
| Fuentes y gráficos locales | Verificado en código | Se comprobaron las rutas de los cinco TTF, fondo y título. |
| Estructura semántica Mobile First | Verificado en código | app.component.html con IDs únicos, labels y contenedor de resultados independiente. |
| Aplicación standalone / OnPush | Verificado | Se conserva AppComponent con plantilla y CSS separados; el compilador Angular acepta la plantilla y TypeScript. |
| Selectores, Card, Button y Table de ui-lib | Parcial | Button, Card y Select están implementados; los filtros usan Select y Card contiene ejemplos temporales. Falta Table. |
| Datos en el frontend | Pendiente | La interfaz aún no consume el servicio; se introducirán muestras estáticas para probar los componentes antes de la integración. |
| Visualización en navegador | Verificado en la base | El servidor local respondió y la base Angular se revisó a 320 × 568, 390 × 844, 1280 × 720 y 1920 × 1080 px. La UI final y la integración siguen pendientes. |

La adaptación se verificó en el CSS generado para los breakpoints de
640, 1024 y 1536 px; falta comprobar las dimensiones y el desplazamiento
en un navegador real. No se ejecutó una compilación completa de la CLI
en esta fase. No se han añadido dependencias.


## 8. Refactorización de legibilidad

- La plantilla conservó sus etiquetas, textos, atributos e IDs anteriores.
  Se añadieron los IDs titulo-principal y enlace-api para facilitar su
  identificación. Las referencias a clases bajaron de 143 a 22; máximo
  por elemento de 13 a 3.
- Se mantuvo Tailwind v3 en las utilidades Flexbox y Grid, y las reglas
  visuales repetidas se agruparon en el CSS del componente.
- Angular (ngc --noEmit) aceptó la plantilla; Tailwind generó correctamente
  las utilidades y el breakpoint sm.
- El navegador real mostró la base de Angular en móvil, HD y Full HD:
  una columna de filtros en móvil, dos en escritorio, controles de 44 px,
  título adaptable, pie visible y sin scroll general a las resoluciones
  probadas. Los registros aún no están implementados; su contenedor tiene
  overflow: auto.
- Se añadieron anotaciones de conexiones internas al final de los seis HTML/CSS propios
  actuales, incluidas las dos maquetas de documentación: archivos vinculados,
  origen de estilos y variables, y destino de selectores. No son contenido
  visible ni afectan a los contratos de la prueba.

## 9. Primer componente reutilizable: ui-button

- Se implementó ButtonComponent standalone y OnPush con los cinco inputs
  de signal y el output clicked de la prueba; se exporta en public-api.ts
  y la demo lo consume mediante el import de paquete `ui-lib`.
- El botón nativo combina disabled y loading mediante computed(); el método
  también comprueba esa condición antes de emitir. La plantilla incluye
  spinner inline, aria-busy y soporte de movimiento reducido. Los estilos
  usan los tokens acordados y valores de respaldo, sin importar archivos
  de la demo. Se mantiene la altura mínima de 44 px y la trazabilidad HTML/CSS.
- Se añadieron ocho ejemplos temporales y un contador de clics en la demo,
  sin conectar datos ni cambiar RecursosService. Los tres tamaños comparten
  el mínimo táctil; se distinguen mediante su padding y el tamaño de texto.
- Validaciones: npm run build:lib y ngc --noEmit de demo-app correctos;
  npm run test:button (3 pruebas de contrato y lógica, con entradas simuladas)
  y npm run test:api (4 pruebas controladas) correctos. PostCSS/Tailwind
  generó las utilidades y los tokens requeridos. La instancia previa en
  localhost:4200 mostraba la versión antigua y el nuevo ng serve en 4201
  terminó durante la compilación, por lo que falta observar la nueva vista
  y probar el evento mediante el botón nativo en el navegador.
- No se añadieron dependencias. Card, Select, Table y la integración final
  siguen pendientes. Los cambios esperan aprobación antes del commit.

## 10. Segundo componente reutilizable: ui-card

- CardComponent se exporta en public-api.ts y se consume por el import de
  paquete `ui-lib`. Es standalone, OnPush y usa input()/output() para los
  tres contratos obligatorios y el evento headerClicked de la prueba.
- title obligatorio, subtitle null por defecto y elevation flat por defecto.
  La cabecera usa un botón HTML para poder activarla con teclado; el resto
  del contenido no dispara ese evento. `ng-content` acepta cualquier contenido
  proyectado, incluido ui-button, sin depender de la API.
- Se trasladó la superficie, radio, borde, título y padding responsive del
  panel al CSS de la tarjeta. La demo usa la variante outlined en resultados y
  muestras flat/raised; `#contenedor-tabla` conserva su scroll independiente.
- Verificación: compilación de ui-lib y ngc --noEmit correctas. Las tres
  pruebas de tarjeta confirmaron contrato, valores por defecto, emisión y
  punto de proyección del paquete. Pasaron tres pruebas de botón y cuatro de
  API; Tailwind y los IDs se comprobaron. La prueba automática no renderiza
  el DOM: se requiere revisar la nueva versión en el navegador.
- Select, Table, conexión con el servicio, diálogos y acciones reales de la
  demo siguen pendientes. No se añadieron dependencias.

## 11. Tercer componente reutilizable: ui-select

- SelectComponent standalone/OnPush se exporta por public-api.ts. Recibe
  los cinco inputs de la prueba, model value: string | null y emite
  selectionChange con SelectOption { label, value }. Angular genera
  valueChange para el enlace bidireccional.
- Se usa select nativo con label envolvente, placeholder, opciones de valores
  únicos y spinner inline. La selección se resuelve por índice para distinguir
  el placeholder del valor vacío permitido. loading y disabled bloquean cambios.
- Resource y Status sustituyen los controles provisionales. El model actualiza
  los signals locales, el título cambia según el recurso y Status se reinicia
  y deshabilita en Locations/Episodes. No hay integración con las consultas HTTP.
- npm run build:lib, ngc --noEmit y 14 pruebas de lógica (4 select, 3 card,
  3 button y 4 API) pasaron. Tailwind generó las utilidades, todos los tokens
  están disponibles y los IDs son únicos. Falta comprobar el nuevo estado en
  el navegador: el servidor existente todavía mostraba la versión de ui-card.
- No se añadieron dependencias ni se modificaron los contratos existentes.
  Table, datos dinámicos, confirmación y visualización de detalles siguen pendientes.
