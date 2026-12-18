# Validación de alcance de la prueba técnica

**Estado de la implementación - 18 de diciembre de 2026**

Se compara el workspace implementado con los requisitos de la prueba de
Instaleap. El video y el envío final requieren la participación del candidato.

- **Verificado:** existe y se comprobó en el workspace.
- **Planificado:** aparece en el diseño/prototipo o la arquitectura, pero aún no
  se implementó en Angular.
- **Pendiente:** requiere programación, documentación o una prueba real.
- **Parcial:** una parte ya se implementó y otra permanece pendiente.

## 1. Configuración y organización

| Requisito | Estado | Evidencia / trabajo pendiente |
| --- | --- | --- |
| Angular 17 o superior | Verificado | Angular 21.2. Una compilación completa anterior pasó; la última revisión compila ui-lib, pero el build de producción de demo-app requiere confirmación final porque termina sin diagnóstico en este entorno. |
| TypeScript en modo estricto | Verificado | `tsconfig.json`: strict y strictTemplates habilitados. |
| Tailwind CSS v3 | Verificado | Dependencia v3; configuración con plantillas de ambos proyectos. |
| Workspace con una librería y una aplicación demo | Verificado | `projects/ui-lib` y `projects/demo-app`; cada uno tiene configuración de compilación y se incluye en `npm run build`. |
| Componentes standalone, OnPush, Signal APIs | Verificado en código | AppComponent y los cuatro componentes son standalone/OnPush; utilizan input/output y Select incorpora model(). |
| Prefijo consistente, exportación pública, uso de la librería como paquete | Verificado en código | Los cuatro componentes y tipos públicos se exportan en `public-api.ts` y se importan desde `ui-lib`, cuyo alias apunta a dist. |
| Tipado estricto, no any y contratos públicos documentados | Verificado en código | Modelos de la API, métodos/signals del servicio y contratos de ui-lib tipados y documentados. |

## 2. Componentes obligatorios

Los cuatro componentes se diseñaron independientemente de Rick and Morty;
la demo decide qué datos, imágenes y columnas mostrar. Los nombres de los
contratos exigidos conservan el inglés.

| Componente | Contrato requerido | Estado |
| --- | --- | --- |
| Button | `label: string`, `variant: 'primary' \| 'secondary' \| 'danger'`, `size: 'sm' \| 'md' \| 'lg'`, `disabled`, `loading`; output `clicked: void`, no emitir si está disabled/loading y mostrar spinner inline. | Verificado en compilación, lógica y navegador |
| Card | `title`, `subtitle: string \| null`, `elevation: 'flat' \| 'raised' \| 'outlined'`; output `headerClicked: void` y proyección mediante ng-content. | Implementado |
| Select | `options` con objetos label/value, `label`, `placeholder`, `loading`, `disabled`; model `value: string \| null`, output `selectionChange` con el objeto de opción seleccionado. | Implementado |
| Table | `columns: TableColumn[]` (key/header), `rows: T[]` genéricas, `loading` con skeleton, `emptyMessage`, `errorMessage: string \| null`; output `actionTriggered` con `{ action: 'view' \| 'delete', row: T }`. | Implementado y probado en lógica y navegador con datos reales |

More es solamente la representación móvil de la acción view. La tabla
emite ambos tipos de acción sin aplicar reglas de negocio. El componente
padre decide si abre una ficha o la confirmación. La librería no debe
contener llamadas HTTP ni lógica específica de la serie.

## 3. Demo e integración de datos

| Requisito | Estado | Comparación con la propuesta |
| --- | --- | --- |
| Characters por defecto al iniciar | Verificado en navegador | El servicio inicia con character; app.config.ts dispara la consulta y la tabla mostró 20 personajes reales. |
| Seleccionar Characters, Locations o Episodes | Verificado en navegador | ui-select llama al servicio, cambia recurso, título y columnas; restablece filtro y página. Se probaron los tres recursos. |
| Filtrar por Alive, Dead o Unknown | Verificado en navegador | Status llama al servicio; se reinicia y deshabilita al salir de Characters. Alive, Dead y Unknown mostraron solo sus registros. |
| Consumir la API pública con peticiones según recurso y filtro | Verificado | HttpClient: se comprobaron los tres endpoints, tres filtros y paginación tanto en el servicio como en la vista Angular. |
| Estado manejado en un servicio con signals | Verificado | RecursosService gestiona datos, recurso, filtro, carga, error y paginación. La interfaz lee sus signals y delega las acciones sin duplicar estado. |
| Mostrar los datos en una tabla genérica | Verificado en navegador | ui-table recibe filas derivadas de los registros reales de los tres recursos; conserva el registro JSON original y adapta las columnas. |
| Paginación de los recursos | Verificado en navegador | Primera, anterior, siguiente y última página, arriba y al final del listado, sincronizadas y deshabilitadas en los límites. Conservan el filtro y reinician el scroll. |
| Ver un registro usando una Card | Verificado funcionalmente | View abre ui-card dentro de un diálogo con un solo borde; Origin y Location muestran nombres, Episodes muestra el total y permite consultar nombres, y las URLs originales siguen accesibles en API references. |
| Emitir acción de eliminación con el registro | Verificado funcionalmente | La tabla emite delete con la fila completa; el diálogo permite Cancel o Delete. Al confirmar se retira solo de la lista local. |
| Feedback de carga, vacío, error y confirmación | Verificado funcionalmente | Carga y error reales; vacío y Reset filter con respuestas controladas; confirmación probada en navegador y en prueba dirigida. |

## 4. Cierre de planeación visual

| Elemento | Estado | Evidencia |
| --- | --- | --- |
| Maquetación semántica vacía | Verificado | [maquetacion.html](mockups/maquetacion.html), IDs estructurales y contenedor de registros. |
| Prototipo interactivo aislado | Verificado | [prototipo-visual.html](mockups/prototipo-visual.html); filtros, detalle, estados y confirmación con datos de muestra. |
| Diseño Mobile First | Verificado en referencia estática | [Once vistas móviles](mockups/revision-movil.png) de 390 × 844 px y [once mockups HD](mockups/hd/) a 1280 × 720 px. La versión integrada se verificó en navegador en ambos formatos. |
| Más información en móvil | Verificado en referencias | Characters: foto/nombre, Status, Species; Locations: dummy/nombre, Type, Dimension; Episodes: dummy/nombre, Episode, Air date, Characters count. |
| Indicador de más datos | Verificado en referencias | More con tres puntos en móvil, ojo View en escritorio; pulsar abre detalle. Botones de 44 px. |
| Filtros y encabezado fijos | Verificado en navegador | Solo el contenedor de tabla presenta scroll de registros; encabezado sticky y filtros fijos comprobados en móvil. Scroll por teclado comprobado; queda probar zoom. |
| Sistema de diseño | Verificado | [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md), medidas, paleta, tokens propuestos, fuentes, iconografía y estados. Las variables globales se aplican desde styles.css. |
| Recursos visuales | Verificado | Fondo, título, tres dummies y cinco TTF con sus licencias; los 13 archivos de assets se copiaron a dist con hashes SHA-256 idénticos. Las fotos reales de muestra de la API aparecen integradas en los PNG de referencia. |

### Comprobaciones ejecutadas

- Una ejecución anterior de `npm run build` compiló ui-lib y demo-app.
  En la revisión final, ui-lib compila y las seis pruebas de integración pasan;
  demo-app termina después de `Building...` sin mensaje diagnóstico en este
  entorno, por lo que hay que repetir el build completo antes de enviar.
- `node docs/mockups/comprobar-maqueta.cjs`: después de instalar las
  dependencias, comprueba HTML, IDs, rutas de imágenes y fuentes, CSS,
  breakpoints y lógica de filtros, cambio de recurso, carga, vacío, error,
  detalle y confirmación/eliminación local mediante DOM simulado.
- Revisión visual de las composiciones móviles y HD; son capturas del
  prototipo HTML renderizado, no de la aplicación Angular ni de datos en vivo.

## 5. Documentación y entrega

| Requisito | Estado | Siguiente paso |
| --- | --- | --- |
| README con instrucciones de instalación y ejecución | Verificado | Incluye `npm install`, compilación de la librería y `npm start`/Angular CLI, además de enlaces a la planeación. |
| README con explicación de arquitectura y uso de componentes | Verificado | Describe arquitectura, contratos de los cuatro componentes, ejemplos de uso y recorrido de datos. |
| JSDoc de APIs públicas | Verificado en código | Inputs, outputs, opciones, métodos de componentes y servicio tienen comentarios junto a sus declaraciones. |
| Uso de IA y decisiones | Verificado hasta esta fase | `PROMPT_HISTORY.txt` (prompts aprobados 001-013) y `DEVELOPMENT_LOG.md`; seguir registrando únicamente prompts autorizados. |
| Repositorio remoto con código y entregables | Parcial | El primer commit final es b08f6bf y aún no se ha publicado; los archivos de documentación y mockups se reservaron para un segundo commit después del primer push. |
| Video de explicación/demostración | Pendiente | Grabar solo cuando funcione la demo y el candidato pueda explicar la arquitectura. |
| Pruebas de la librería y validación de integración | Parcial | Integración, detalle y confirmación verificados; queda confirmar el build final de producción y revisar zoom manualmente. |

## Conclusión

Los cuatro componentes, la consulta de los tres recursos, el filtro, la
paginación y los diálogos están implementados. La entrega todavía necesita
el video del candidato, la revisión manual final y el envío solicitado.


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
| Selectores, Card, Button y Table de ui-lib | Verificado en código | Los cuatro componentes están implementados; Card proyecta Table, los filtros usan Select y Button permite reiniciar la prueba. |
| Datos en el frontend | Verificado | La interfaz consume los signals del servicio, muestra los tres recursos reales y presenta detalle y confirmación. |
| Visualización en navegador | Verificado con datos reales | Tabla, filtros y paginación revisados a 320 × 568, 390 × 844, 1280 × 720 y 1920 × 1080 px. |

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

## 12. Cuarto componente reutilizable: ui-table

- TableComponent<T> standalone/OnPush se exporta junto con TableColumn<T>
  y TableAction<T>. Los cinco inputs y el output cumplen los contratos de
  la prueba. Se añadieron propiedades opcionales visibility y template para
  agrupar datos en móvil y representar celdas complejas. El contrato no
  depende de recursos de Rick and Morty.
- La demo muestra muestras locales y dummies; no representa todavía los
  datos de la API. El selector Resource cambia columnas y registros, y
  Status filtra Characters. El servicio permanece independiente.
- Carga con cinco filas skeleton, ausencia de resultados, error con role
  alert y estado normal se probaron en el navegador. View y Delete emiten
  el registro seleccionado sin modificarlo; los diálogos siguen pendientes.
- Validación responsive de la app real: 320 × 568 y 390 × 844 muestran Name,
  Details y Actions, mientras 1280 × 720 y 1920 × 1080 muestran los campos
  por separado. Las miniaturas de Characters miden 64, 72, 88 y 96 px,
  respectivamente; botones de 44 px, sin desborde horizontal. Filtros fijos
  y encabezado sticky comprobados desplazando las filas en móvil.
- Compilación de ui-lib y ngc --noEmit de demo-app correctas. Pasaron 18
  pruebas de lógica: 4 Table, 4 Select, 3 Card, 3 Button y 4 API. No se
  añadieron dependencias.
- Próximo paso: integrar signals del servicio con la vista, reemplazar
  las muestras por registros reales, mostrar todos sus campos en ui-card
  y confirmar explícitamente la eliminación.

## 13. Integración de datos con los componentes

- AppComponent inyecta RecursosService y vincula sus signals a ui-select y
  ui-table. Se quitaron los registros ilustrativos y el selector de estados
  de prueba; la consulta inicial permanece en app.config.ts y no se duplica.
- filas-tabla.ts adapta las tres formas de respuesta a las columnas actuales
  y conserva el objeto original para la futura ficha. Los personajes usan
  fotos reales con respaldo local; Locations y Episodes conservan sus dummies.
- En navegador se comprobó Characters (20 filas en primera página), Alive,
  Dead, Unknown, Prev/Next (mantienen el filtro), Locations y Episodes. Una
  consulta de Locations falló y Retry recuperó la página; se observaron
  cinco skeletons y aria-busy mientras cargaba.
- Se probó el diseño a 320 × 568, 390 × 844, 1280 × 720 y 1920 × 1080
  sin desborde horizontal. El scroll del listado no mueve filtros y vuelve
  a cero al cambiar de página. La ubicación inicial del paginador, fuera del
  scroll, se sustituyó por la distribución descrita en la sección 14.
- npm run test:integration incorpora cuatro pruebas de las clases reales con
  respuestas controladas: adaptación y conservación del JSON, navegación,
  filtro, vacío, error y recuperación, eventos y respaldo de imagen.
- No se agregaron dependencias ni se modificaron los contratos de ui-lib.
  Los eventos aún no abren un modal ni confirman eliminación; eso se
  completará en la fase siguiente.

- En aquella ejecución, `ng build demo-app` terminó con código -1073741819
  sin diagnóstico Angular. Una ejecución posterior completa del 18/12/2026
  terminó correctamente; véase la sección 16.

## 14. Ajuste responsive y paginación al final

- Logo centrado horizontalmente y Resource Explorer debajo. Filtros fijos,
  cabecera sticky y Prev/Next centrados dentro del scroll al final de los
  registros. La navegación vuelve al inicio y devuelve el foco al listado.
- Se redujo el espacio vertical y se ajustaron las miniaturas con tokens
  locales, sin modificar contratos ni reducir los objetivos táctiles de 44 px.
- Filas iniciales completamente visibles con datos reales:

| Área visible (px) | Characters | Locations | Episodes |
| --- | ---: | ---: | ---: |
| 1316 × 655 | 3 | 3 | 3 |
| 1280 × 720 | 4 | 4 | 4 |
| 1920 × 1080 | 6 | 6 | 6 |
| 390 × 844 | 4 | 3 | 3 |
| 390 × 740 | 4 | 3 | 3 |
| 360 × 640 | 3 | 3 | 3 |
| 320 × 568 | 3 | 3 | 3 |

No se observó desborde horizontal de la página. Las filas con contenido
largo pueden crecer para no recortar información. Pasaron las 22 pruebas
acumuladas y la comprobación de plantillas con ngc --noEmit. La compilación
de producción completa se verificó posteriormente; véase la sección 16.

## 15. Ficha y confirmación

- View/More muestra el objeto original completo, incluidas referencias,
  listas, URL y fecha de creación. El contenido largo desplaza el interior
  del diálogo; en 390 × 740 px se verificó sin desborde horizontal.
- Delete solicita confirmación; Cancel y Escape dejan intacta la lista.
  Confirmar elimina solo de la vista local durante la sesión. Se comprobó
  que la primera fila siguiente ocupa su lugar y el servicio mantiene el
  registro original. Al cerrar vuelve el foco al control anterior o a la lista.
- Pasaron las cuatro pruebas dirigidas de integración y ngc --noEmit. No se
  reejecutaron todas las pruebas de componentes porque no cambiaron.

## 16. Compilación de producción y entrega

- El 18/12/2026 `npm run build` terminó con código 0. La salida contiene
  `dist/ui-lib` y `dist/demo-app/browser/index.html`, junto con JS, CSS,
  fuentes e imágenes de la demo. Esto resuelve el fallo de la ejecución
  anterior en este entorno.
- `main` y `origin/main` se comprobaron sincronizados en ebd9a66 antes
  de actualizar esta documentación. Esta actualización queda local hasta
  que el candidato dé el visto bueno para un nuevo commit.
- Pendientes de entrega: grabar el video solicitado, verificar el enlace
  público del repositorio y enviar todos los entregables según el correo.
  Guion y lista de comprobación en [GUIA_ENTREGA.md](GUIA_ENTREGA.md).

## 17. Mejoras finales de navegación, ficha y recuperación

- Revisada la prueba técnica original: se exige mostrar todos los campos en
  la ficha, pero no un formato concreto de las referencias. Los nombres de
  Origin y Location quedan visibles y sus URLs se conservan desplegables.
- Se comprobó en navegador el primer y último límite de Characters (1/42 y
  42/42), la sincronización de ambas navegaciones y los 51 nombres de
  episodios de Rick Sanchez consultados a la API real.
- La ficha usa una tarjeta sin borde duplicado. Cerrar permanece dentro de
  su encabezado; las listas extensas permiten scroll. El error se centra y
  tiene Retry; se reintentan fallos transitorios hasta dos veces. Las fotos
  fallidas se reintentan individualmente, no se refresca la colección.
- Pruebas específicas: cinco comprobaciones de API, componentes Card/Table
  e integración; las seis pruebas de integración actualizadas pasan,
  incluida recuperación de imagen sin consulta adicional y borrado local.
  `npm run build:lib` y `ngc --noEmit` pasaron con los cambios finales.
- La compilación completa de producción de esta revisión no pudo confirmarse:
  el proceso de demo-app terminó en este entorno sin diagnóstico. Volver a
  ejecutar `npm run build` en la terminal local antes de enviar. La instancia
  de desarrollo permitió comprobar la navegación y la ficha con datos reales.
- La maqueta, prototipo interactivo y capturas de móvil/HD fueron actualizados
  al diseño final; las capturas muestran datos ilustrativos del prototipo.
