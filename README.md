# Instaleap Frontend — UI Component Library

Prueba técnica para el rol de aprendiz frontend. El workspace contiene una librería Angular de componentes reutilizables (`ui-lib`) y una aplicación de demostración (`demo-app`) que consulta la API de Rick and Morty mediante un servicio Angular.

## Configuración inicial

### 1. Requisitos previos

- Git para clonar el repositorio.
- Node.js 24 (recomendado). El proyecto también admite Node.js 20 desde la
  versión 20.19 y Node.js 22 desde la versión 22.12, según `package.json`.
- npm, incluido con Node.js.
- Conexión a Internet para instalar las dependencias, consultar la API pública
  de Rick and Morty y cargar las imágenes de los personajes.

El proyecto utiliza Angular 21, TypeScript en modo estricto y Tailwind CSS 3.
Estas dependencias se instalan localmente con npm. No es necesario instalar
Angular CLI de forma global, configurar variables de entorno, conseguir claves
de API, levantar un backend adicional ni configurar una base de datos.

Para comprobar que las herramientas están instaladas, ejecutar en una terminal:

```sh
git --version
node --version
npm --version
```

### 2. Clonar el repositorio

Abrir una terminal en la carpeta donde se desea guardar el proyecto y ejecutar:

```sh
git clone https://github.com/Juanfepm/instaleap-frontend.git
cd instaleap-frontend
```

Si el repositorio ya está descargado, basta con abrir su carpeta raíz (la que
contiene `package.json` y `angular.json`). También se puede abrir desde Visual
Studio Code y utilizar su terminal integrada para los pasos siguientes.

### 3. Instalar las dependencias

```sh
npm install
```

Esperar a que termine la instalación. Como alternativa para una instalación
limpia con las versiones registradas en `package-lock.json`, usar `npm ci`
en lugar de `npm install`.

### 4. Compilar la librería de componentes

```sh
npm run build:lib
```

Este paso es necesario antes de iniciar la demo: genera el paquete `ui-lib` en
`dist/ui-lib`, del que la aplicación importa los cuatro componentes mediante
su API pública.

### 5. Iniciar la aplicación

```sh
npm start
```

Esperar a que Angular termine la compilación y muestre la dirección local en
la terminal. Abrir [http://localhost:4200](http://localhost:4200) en el
navegador. Mantener la terminal abierta mientras se utiliza la aplicación;
para detener el servidor, presionar `Ctrl+C`.

Al ingresar se muestra el listado de Characters. Desde los selectores se puede
cambiar entre Characters, Locations y Episodes, y filtrar los personajes por
estado. La paginación permite recorrer los resultados de la API; View (More
en móvil) abre el detalle y Delete solicita confirmación antes de retirar un
registro de la lista local, sin modificar la API externa.

### 6. Otros comandos útiles

| Comando | Función |
| --- | --- |
| `npm run build` | Compila la librería y la demo para generar sus archivos de distribución. |
| `npm run watch:lib` | Reconstruye la librería al editar sus archivos. Ejecutarlo en otra terminal si se está desarrollando la librería. |
| `npm run test:integration` | Comprueba la integración con respuestas controladas, después de compilar la librería. |
| `npm run test:api` | Comprueba el servicio HTTP con respuestas controladas. |
| `npm run test:api:real` | Comprueba el servicio con consultas a la API pública; requiere conexión a Internet. |

La compilación completa genera `dist/ui-lib` y `dist/demo-app`. No es
necesario ejecutarla para abrir la demo en modo de desarrollo si ya se
realizó `npm run build:lib`.

### Solución de problemas frecuentes

- Si npm no reconoce un comando, comprobar que Node.js y npm estén instalados
  y que la terminal esté ubicada en la raíz del repositorio.
- Si Angular no encuentra `ui-lib`, ejecutar `npm run build:lib` antes de
  volver a iniciar la aplicación.
- Si el puerto 4200 está ocupado, detener el servidor anterior o ejecutar
  `npm start -- --port 4201` y abrir `http://localhost:4201`.
- Si no se muestran datos, comprobar la conexión con la API pública y usar
  el botón Retry de la aplicación.

## Arquitectura

- `projects/ui-lib`: componentes independientes del dominio, expuestos por `src/public-api.ts`.
- `projects/demo-app`: presentación de la demo, modelos y servicio para el estado y las consultas HTTP.
- `tailwind.config.js`: configuración de estilos compartida; escanea las plantillas de ambos proyectos.
- `PROMPT_HISTORY.txt`: prompts aprobados y razones de las decisiones.
- `DEVELOPMENT_LOG.md`: bitácora de desarrollo y uso de IA.
- `DESIGN_SYSTEM.md`: paleta, tipografía, medidas, adaptación, mockups de estados y recursos gráficos de la demo.
- `docs/GUIA_ENTREGA.md`: recorrido sugerido para el video y comprobaciones antes de enviar la prueba.

La capa de datos y los cuatro componentes obligatorios (`ui-button`, `ui-card`, `ui-select` y `ui-table`) están integrados en la demo. Se consultan los tres recursos, se filtran personajes y se recorren las páginas reales. View abre una ficha completa; Delete pide confirmación y retira la fila solo de la lista local.

## Componentes de ui-lib

### `ui-button`

Botón reutilizable, standalone y OnPush. Utiliza un botón HTML nativo.

| Entrada | Tipo | Valor inicial |
| --- | --- | --- |
| `label` | `string` | Obligatorio |
| `variant` | `ButtonVariant`: `primary`, `secondary`, `danger` | `primary` |
| `size` | `ButtonSize`: `sm`, `md`, `lg` | `md` |
| `disabled` | `boolean` | `false` |
| `loading` | `boolean` | `false` |

**Salida:** `clicked` (`void`). No se emite mientras el botón esté
deshabilitado o cargando. En carga muestra un indicador junto al texto.

Importar `ButtonComponent` desde `ui-lib` y añadirlo a `imports` del
componente standalone consumidor. Ejemplo de plantilla:

```html
<ui-button label="Retry" variant="primary" (clicked)="reintentar()"></ui-button>
```

El método `reintentar()` lo proporciona el componente que usa el botón;
la librería no decide qué acción se realiza. La demo aporta los tokens del
sistema de diseño mediante CSS global, y Tailwind incluye las utilidades
de la plantilla gracias al escaneo de `projects/ui-lib/src`. Si se utiliza
el paquete compilado en otro proyecto con Tailwind, se debe incluir su
bundle en las rutas de escaneo (o generar las utilidades equivalentes).
Los colores y las medidas tienen valores de respaldo en el CSS del botón.

La muestra temporal de variantes, tamaños y estados se retiró al incorporar
la tabla; `ui-button` se usa en las acciones de recuperación, cierre y confirmación.

Para comprobar el contrato y la lógica del botón compilado, ejecutar
`npm run build:lib` seguido de `npm run test:button`. La prueba usa Node
y Angular sin dependencias adicionales. Los estados se simulan mediante
signals de prueba, por lo que esta comprobación no sustituye la revisión
del botón nativo, los estilos ni los bindings en el navegador.

### `ui-card`

Contenedor reutilizable, standalone y OnPush. La tarjeta tiene un encabezado
interactivo y un cuerpo donde se proyecta el contenido del consumidor.

| Entrada | Tipo | Valor inicial |
| --- | --- | --- |
| `title` | `string` | Obligatorio |
| `subtitle` | `string \| null` | `null` |
| `elevation` | `CardElevation`: `flat`, `raised`, `outlined` | `flat` |

**Salida:** `headerClicked` (`void`). Se emite al pulsar el botón nativo del
encabezado. Interactuar con el contenido proyectado no emite este evento.

Importar `CardComponent` desde `ui-lib` y agregarlo a `imports` del
componente consumidor. Por ejemplo, si también se importa `ButtonComponent`:

```html
<ui-card title="Details" subtitle="Selected record" elevation="outlined">
  <p>Record information</p>
  <ui-button label="Close" (clicked)="cerrar()"></ui-button>
</ui-card>
```

Angular coloca los hijos escritos dentro de `ui-card` en el `ng-content`
de `card.component.html`. Sus propiedades y eventos siguen perteneciendo
al componente consumidor; por eso `cerrar()` se define fuera de la librería.
La tarjeta no conoce los datos ni impone un desplazamiento propio.
La demo aporta los tokens CSS y decide qué sección puede desplazarse.

La tarjeta outlined es el panel de resultados real y la tarjeta flat se usa
dentro del diálogo de detalle. El slot opcional `card-header-action` permite
proyectar controles junto al título; los ejemplos de raised se retiraron tras
validar el componente. Ejecutar `npm run build:lib` y
`npm run test:card` para comprobar el contrato, los valores iniciales,
el evento y el punto de proyección del componente compilado.

### `ui-select`

Selector nativo reutilizable, standalone y OnPush, sin dependencias de formularios.

| Entrada | Tipo | Valor inicial |
| --- | --- | --- |
| `options` | `SelectOption[]` (objetos `{ label: string, value: string }`) | `[]` |
| `label` | `string` | Obligatorio |
| `placeholder` | `string` | `Select an option` |
| `loading` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `value` | `model<string \| null>` | `null` |

**Salidas:** `selectionChange` emite el objeto `SelectOption` al cambiar la
selección; `valueChange` es generado por Angular a partir de `model()`.
No se emiten cambios de selección si el control está bloqueado o si se
intenta elegir el placeholder. Cada opción debe tener un valor único; el
valor vacío `''` es válido y distinto de `null`, que representa ausencia
de selección. `loading` muestra un spinner e impide seleccionar.

```html
<ui-select
  label="Resource"
  [options]="opcionesRecurso"
  [(value)]="recursoSeleccionado"
  (selectionChange)="cambiarRecurso($event)"
></ui-select>
```

`[(value)]` conecta el model con un signal escribible del componente padre.
El cambio actualiza ese signal; también se puede cambiar desde el padre.
`selectionChange` entrega la opción completa para ejecutar otra acción.
La demo usa opciones fijas para Resource y Status, cambia el título según el
recurso, reinicia el filtro al cambiar de recurso y delega las peticiones al
servicio de datos. Status se deshabilita fuera de Characters.

Ejecutar `npm run build:lib` y `npm run test:select` para comprobar contrato,
model, eventos, bloqueo y cambios en la lista de opciones. Las pruebas usan
signals simulados, sin DOM ni nuevas dependencias.

### `ui-table`

Tabla HTML reutilizable, standalone y OnPush, con un tipo genérico `T`
para los registros. No conoce la API ni modifica sus filas.

| Entrada | Tipo | Valor inicial |
| --- | --- | --- |
| `columns` | `TableColumn<T>[]` (`key` y `header`) | `[]` |
| `rows` | `T[]` | `[]` |
| `loading` | `boolean` | `false` |
| `emptyMessage` | `string` | `No results found.` |
| `errorMessage` | `string \| null` | `null` |

**Salida:** `actionTriggered` emite `{ action: 'view' | 'delete', row: T }`.
La tabla decide cómo representar los cuatro estados, con prioridad carga,
error, vacío y resultados; las acciones solo están disponibles con datos.

```typescript
interface Producto {
  nombre: string;
  cantidad: number;
}

readonly columnas: TableColumn<Producto>[] = [
  { key: 'nombre', header: 'Name' },
  { key: 'cantidad', header: 'Quantity' },
];
readonly filas: Producto[] = [{ nombre: 'Cable', cantidad: 4 }];
```

```html
<ui-table [columns]="columnas" [rows]="filas" (actionTriggered)="registrarAccion($event)"></ui-table>
```

`key` identifica la propiedad de cada objeto y `header` el encabezado.
La tabla genera las filas y celdas mediante `@for`. Las columnas admiten
dos propiedades opcionales: `visibility` (`mobile` o `desktop`) y `template`
(`TemplateRef` con la fila como contexto). Esto permite renderizar imágenes
y detalles desde la demo sin acoplar la librería a un dominio. Una columna
que no declara plantilla muestra su valor como texto. Cada key debe ser única.

La demo utiliza `filas-tabla.ts` para transformar los registros reales de
RecursosService en filas adaptadas a cada recurso. Cada fila conserva el
registro original, incluidas las propiedades que no se muestran en la tabla.
More/View abre el detalle con todos los campos del registro, incluidas las
listas de relaciones y metadatos. Delete abre una confirmación; Cancel y
Escape conservan el registro. La eliminación confirmada afecta únicamente
la lista local de esta sesión: la API pública no admite borrar registros.

En personajes se muestran los nombres de Origin y Location y el total de
episodios. Al expandir el total se consultan sus nombres en una solicitud
agrupada. Los enlaces originales pueden verse en API references para conservar
todos los campos exigidos por el PDF. La tabla admite un slot opcional
`table-error-action` para proyectar la acción de recuperación junto al error.

Ejecutar `npm run build:lib` y `npm run test:table` para comprobar el contrato,
lectura de celdas, precedencia de estados y eventos sin mutación de filas.

## Planeación visual

- [Sistema de diseño](DESIGN_SYSTEM.md): referencia de colores, medidas, tipografía y responsive.
- [Maquetación estructural](docs/mockups/maquetacion.html): abrir en el navegador para ver las cajas semánticas e IDs sin datos; añadir `#fondo-dialogo` a la URL para ver el esquema de la ficha.
- [Prototipo visual](docs/mockups/prototipo-visual.html): abrir en el navegador para probar las vistas y estados con datos de muestra, sin iniciar Angular.
- [Mockups móviles](docs/mockups/revision-movil.png) y [resumen HD](docs/mockups/resumen-hd.png): once vistas actualizadas por formato; [móvil individual](docs/mockups/movil/) y [HD individual](docs/mockups/hd/).
- [Wireframe móvil y HD](docs/mockups/wireframe-movil-hd.png).
- [Fuentes locales y licencias](projects/demo-app/src/assets/fonts/README.md).
- [Validación de alcance de la prueba](docs/VALIDACION_PRUEBA.md): requisitos verificados, planificados y pendientes.

La vista móvil agrupa los datos relevantes sin ocultar la foto ni las acciones. More representa la acción View y abre la ficha de detalle. Los filtros permanecen visibles mientras se desplazan los registros. El prototipo está separado de Angular y sirve como referencia visual.


## Capa de datos de la demo

El servidor REST ya existe: [Rick and Morty API](https://rickandmortyapi.com/documentation).
No hace falta instalar una base de datos ni crear un backend PHP, Python o Node.js.

- `projects/demo-app/src/app/models/recursos.model.ts`: interfaces de personajes,
  ubicaciones, episodios, campos comunes y respuesta paginada. Se mantienen
  los nombres originales de las propiedades de la API.
- `projects/demo-app/src/app/services/recursos.service.ts`: servicio de Angular
  con `HttpClient`, signals de solo lectura para los componentes y control de
  peticiones. No pertenece a la librería genérica `ui-lib`.
- `projects/demo-app/src/app/app.config.ts`: configura HttpClient y hace la
  consulta inicial de personajes al arrancar, sin bloquear la interfaz.

| Consulta | Ejemplo |
| --- | --- |
| Characters | GET /api/character?page=1 |
| Locations | GET /api/location?page=1 |
| Episodes | GET /api/episode?page=1 |
| Personajes filtrados | GET /api/character?page=1&status=dead |

La API entrega hasta 20 registros por página, además de total, número de
páginas y enlaces siguiente/anterior. El servicio conserva esa información,
incluidos todos los campos de cada registro para la ficha de detalle.
No descarga todos los recursos a la vez. Los controles de primera, anterior,
siguiente y última página aparecen arriba y después del último registro,
dentro del scroll. Al cambiar de página, el listado vuelve al inicio y
conserva el filtro. Los límites y la carga deshabilitan los controles.
Ante fallos transitorios se realizan hasta dos reintentos automáticos y
Retry permite repetir manualmente la consulta.

### API del servicio

| Signal pública | Contenido |
| --- | --- |
| `recurso()` | character, location o episode |
| `filtroEstado()` | alive, dead, unknown o null (todos) |
| `pagina()` | Página activa |
| `registros()` | Registros completos de la consulta |
| `paginacion()` | count, pages, next, prev; se conserva al navegar en la misma colección |
| `cargando()` | Petición en curso |
| `error()` | Mensaje de error o null |
| `permiteFiltroEstado()` | Solo true para personajes |
| `sinResultados()` | Respuesta vacía, sin error ni carga |

AppComponent llama a `cambiarRecurso(recurso)`,
`cambiarFiltroEstado(filtro)`, `cambiarPagina(pagina)` o
`cargarRecursos()` (reintento) y lee los signals.
Al cambiar de recurso se limpia el filtro y se vuelve a página 1. Al cambiar
el filtro se vuelve a página 1. El servicio cancela peticiones anteriores
para no mostrar datos desactualizados. El 404 de la API que indica que
no hay coincidencias se trata como vacío, no como fallo de conexión.

### Comprobar el servicio

Desde la raíz, con las dependencias ya instaladas:

```sh
npm run test:api
npm run test:api:real
```

La primera comprobación usa respuestas controladas, pero el HttpClient real
de Angular, para probar carga, filtros, paginación, vacío, errores, reintento
y cancelación. La segunda añade consultas mediante HttpClient y FetchBackend
a la API pública; requiere internet. Utiliza Node y TypeScript ya instalados,
sin agregar dependencias de pruebas. En entornos de Node 24 con proxy puede
ejecutarse `node --use-env-proxy scripts/comprobar-api.mjs --real`.

Para comprobar TypeScript estricto sin generar una compilación:

```sh
npx tsc --noEmit -p projects/demo-app/tsconfig.app.json
```

La prueba real valida el servicio y las respuestas de la API de manera aislada;
no sustituye verificar la aplicación Angular renderizada en el navegador.


## Base visual de Angular

La demo conserva el diseño Mobile First aprobado y consume los signals del
servicio sin hacer peticiones HTTP desde los componentes.

- `projects/demo-app/src/styles.css`: variables de diseño, fuentes y base global.
- `tailwind.config.js`: utilidades de Tailwind vinculadas a los tokens.
- `projects/demo-app/src/app/app.component.html`: encabezado, filtros,
  panel de resultados, paginación, feedback y pie.
- `projects/demo-app/src/app/app.component.ts`: obtiene RecursosService con
  inject(), decide qué columnas mostrar y recibe los eventos de los controles.
- `projects/demo-app/src/app/filas-tabla.ts`: adaptador de datos de la API a
  FilaVista. Conserva el objeto original (`registro`) y prepara las miniaturas,
  campos visibles y contadores para las celdas.
- `projects/demo-app/src/app/app.component.css`: fondo y detalles de la demo.

### Recorrido de los datos

1. `app.config.ts` inicia la consulta de personajes.
2. RecursosService recibe el JSON con HttpClient y actualiza sus signals.
3. `filasTabla = computed(() => this.recursos.registros().map(prepararFila))`
   transforma el resultado en filas; cada una conserva el objeto original.
4. `[rows]="filasTabla()"` entrega esas filas a ui-table, mientras loading
   y error se vinculan directamente a los signals del servicio.
5. Al cambiar Resource/Status, ui-select emite selectionChange y la demo
   llama al servicio, que reinicia la página y consulta los nuevos datos.
6. Primera/Anterior/Siguiente/Última página aparecen arriba y al final.
   Retry y Reset filter reutilizan ui-button; todas estas acciones delegan al
   servicio sin duplicar estado ni modificar los registros de la API.

Las imágenes de personajes proceden de la API, con dummy local de respaldo
ante un fallo. Las fotos fallidas se reintentan individualmente hasta dos veces
con 1,5 segundos de separación; al navegar se permite intentarlas de nuevo.
Las consultas transitorias se reintentan hasta dos veces (1,5 y 3 segundos);
si fallan, aparece el error con Retry. Las eliminaciones locales permanecen.
Locations y Episodes utilizan sus dummies grises como se
acordó. Los diálogos se cierran con Escape, botón o fondo; conservan el foco
durante su uso y lo devuelven al botón de origen o al listado.

Abrir `http://localhost:4200` después de ejecutar `npm start`.
Con el paquete compilado, `npm run test:integration` ejecuta seis pruebas
de las clases reales de la demo y el servicio con respuestas controladas.
No sustituye probar las pantallas en el navegador con acceso a Internet.

### Convenciones de implementación

Se utiliza una combinación de utilidades breves de Tailwind v3 y CSS
semántico. Los IDs describen contenedores únicos, las clases propias
agrupan estilos repetidos y los valores compartidos provienen de styles.css.
Las anotaciones al final de los archivos HTML y CSS identifican los archivos
que los cargan, el origen de sus estilos y el destino de los selectores, sin
mostrarse en la interfaz.
