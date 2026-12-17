# Validación de alcance de la prueba técnica

**Cierre de planeación visual — 17 de diciembre de 2026**

Se compara el workspace y la propuesta con el PDF de Instaleap. No equivale
a la entrega final ni certifica que funcionen componentes todavía sin código.

- **Verificado:** existe y se comprobó en el workspace.
- **Planificado:** aparece en el diseño/prototipo o la arquitectura, pero aún no
  se implementó en Angular.
- **Pendiente:** requiere programación, documentación o una prueba real.

## 1. Configuración y organización

| Requisito | Estado | Evidencia / trabajo pendiente |
| --- | --- | --- |
| Angular 17 o superior | Verificado | Angular 21.2; ambos proyectos compilan. |
| TypeScript en modo estricto | Verificado | `tsconfig.json`: strict y strictTemplates habilitados. |
| Tailwind CSS v3 | Verificado | Dependencia v3; configuración con plantillas de ambos proyectos. |
| Workspace con una librería y una aplicación demo | Verificado | `projects/ui-lib` y `projects/demo-app`; se compilan por separado y mediante `npm run build`. |
| Componentes standalone, OnPush, Signal APIs | Planificado | El componente raíz ya es standalone/OnPush. Los cuatro componentes y sus input/output/model todavía faltan. |
| Prefijo consistente, exportación pública, uso de la librería como paquete | Planificado | Prefijos ui y app configurados; alias ui-lib apunta a dist. `public-api.ts` está vacío hasta desarrollar los componentes. No importar archivos internos de la librería desde la demo. |
| Tipado estricto, no any y contratos públicos documentados | Planificado | Modelos y contratos deben definirse y comprobarse al programar. |

## 2. Componentes obligatorios

Los cuatro componentes se diseñarán independientemente de Rick and Morty;
la demo decidirá qué datos, imágenes y columnas mostrar. Los nombres de los
contratos exigidos conservan el inglés.

| Componente | Contrato por implementar | Estado |
| --- | --- | --- |
| Button | `label: string`, `variant: 'primary' \| 'secondary' \| 'danger'`, `size: 'sm' \| 'md' \| 'lg'`, `disabled`, `loading`; output `clicked: void`, no emitir si está disabled/loading y mostrar spinner inline. | Planificado |
| Card | `title`, `subtitle: string \| null`, `elevation: 'flat' \| 'raised' \| 'outlined'`; output `headerClicked: void` y proyección mediante ng-content. | Planificado |
| Select | `options` con objetos label/value, `label`, `placeholder`, `loading`, `disabled`; model `value: string \| null`, output `selectionChange` con el objeto de opción seleccionado. | Planificado |
| Table | `columns: TableColumn[]` (key/header), `rows: T[]` genéricas, `loading` con skeleton, `emptyMessage`, `errorMessage: string \| null`; output `actionTriggered` con `{ action: 'view' \| 'delete', row: T }`. | Planificado |

More es solamente la representación móvil de la acción view. La tabla
emitirá ambos tipos de acción sin aplicar reglas de negocio. El componente
padre decidirá si abre una ficha o la confirmación. La librería no debe
contener llamadas HTTP ni lógica específica de la serie.

## 3. Demo e integración de datos

| Requisito | Estado | Comparación con la propuesta |
| --- | --- | --- |
| Characters por defecto al iniciar | Planificado | Se representa en el prototipo. |
| Seleccionar Characters, Locations o Episodes | Planificado | Selector Resource; cambiarlo limpia el filtro y solicita el recurso nuevo en la futura app. |
| Filtrar por Alive, Dead o Unknown | Planificado | Selector Status en Characters. Locations y Episodes no poseen status, así que el control se deshabilita con explicación. |
| Consumir la API pública con peticiones según recurso y filtro | Pendiente | El prototipo usa datos de muestra; las imágenes se enlazan a la API, pero no existe aún el servicio de consulta. No confundir las fotos con la integración HTTP de datos. |
| Estado manejado en un servicio con signals | Pendiente | Definir modelos de respuesta, loading, error, datos, recurso/filtro y peticiones; los componentes consumen el estado sin HTTP directo. |
| Mostrar los datos en una tabla genérica | Planificado | Tres columnas en móvil: foto/nombre, Details y Actions; en escritorio se separan los campos. El PDF exige tabla, pero no una distribución fija de todas las columnas. |
| Ver un registro usando una Card | Planificado | Mockups y prototipo muestran modal de detalle; la app final deberá mostrar **todos** los campos, incluidas listas, URLs y metadatos. |
| Emitir acción de eliminación con el registro | Planificado | La tabla emitirá delete; la demo presenta confirmación explícita. Retirar el registro de los datos locales es opcional, no es una eliminación remota. |
| Feedback de carga, vacío, error y confirmación | Planificado | Las cuatro pantallas están diseñadas y son comprobables con datos de muestra. En Angular deberán responder a los estados reales. |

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
| Uso de IA y decisiones | Verificado hasta esta fase | `PROMPT_HISTORY.txt` (prompts aprobados 001–008) y `DEVELOPMENT_LOG.md`; seguir registrando únicamente prompts autorizados. |
| Repositorio remoto con código y entregables | Pendiente de sincronización | Commit de cierre visual local; el acceso remoto debe confirmar la subida. Se entregará el código completo al finalizar. |
| Video de explicación/demostración | Pendiente | Grabar solo cuando funcione la demo y el candidato pueda explicar la arquitectura. |
| Pruebas de la librería y validación de integración | Pendiente | Verificar inputs, outputs, loading/error/empty, filtros, formularios, detalle, confirmación y accesibilidad. Las pruebas sugeridas, Storybook, publicación o despliegue son mejoras opcionales, no sustituyen lo obligatorio. |

## Conclusión

La propuesta satisface el alcance **visual** solicitado: interfaz de tabla,
dos selectores, tres recursos, cuatro estados y detalle. No se añade
un carrusel, reproductor ni pantalla de inicio ajenos a la prueba. La
arquitectura inicial cumple las versiones y estructura. Lo siguiente
es desarrollar la librería genérica, exportar sus contratos, construir
el servicio con signals y conectar la demo real; después validar y
documentar la entrega completa.
