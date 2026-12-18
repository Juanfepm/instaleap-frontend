# Guía breve para el video y la entrega

## Antes de grabar

1. Desde la raíz del proyecto, ejecutar `npm install` si faltan dependencias.
2. Ejecutar `npm run build` y comprobar que termine sin errores.
3. Ejecutar `npm start` y abrir `http://localhost:4200/`.
4. Comprobar que hay conexión a Internet para cargar los registros de la API.
5. Tener abiertos VS Code y el navegador. Ajustar el zoom para que texto y acciones se lean con claridad.

## Recorrido sugerido del video

- Presentación breve: nombre, objetivo de la prueba y división del workspace entre `ui-lib` y `demo-app`.
- Mostrar los cuatro componentes de `ui-lib`: Button, Card, Select y Table. Explicar que no dependen de Rick and Morty.
- En la demo, cambiar entre Characters, Locations y Episodes. Mostrar el filtro Status solo para personajes y usar los controles de primera, anterior, siguiente y última página, arriba y al final de la lista.
- Abrir View/More y señalar que la ficha conserva todos los campos del registro, también los que no caben en la tabla. Mostrar el total de Episodes, desplegar los nombres y explicar por qué las URL técnicas quedan en API references.
- Pulsar Delete y después Cancel para demostrar que no se elimina sin confirmar. Repetir y confirmar con otro registro: desaparece de la lista local; la API no se modifica.
- Mostrar brevemente el código: `models/recursos.model.ts` tipa la respuesta, `services/recursos.service.ts` consulta la API y usa signals, `filas-tabla.ts` adapta registros, `app.component.ts` une el servicio con la interfaz.
- Si el tiempo del video lo permite, mostrar la vista móvil y explicar que el contenido desplaza la lista sin perder los filtros.

Explicar con tus propias palabras las decisiones que puedas defender; esta lista sirve como apoyo, no como texto para leer literalmente.

## Guion breve sugerido (aproximadamente 3 minutos)

| Tiempo | Acción en pantalla | Explicación en tus palabras |
| --- | --- | --- |
| 0:00-0:20 | Mostrar la raíz del workspace. | «Separé la librería reutilizable `ui-lib` de la aplicación `demo-app`, que consume la API». |
| 0:20-0:55 | Abrir los cuatro componentes y `public-api.ts`. | «Button, Card, Select y Table usan entradas, salidas y modelos con signals; son standalone y OnPush. La demo los importa desde la API pública». |
| 0:55-1:30 | En la app cambiar de Characters a Locations y Episodes y regresar. | «Un servicio hace HTTP y conserva recurso, filtro, datos, carga y error como signals; al cambiar recurso el filtro vuelve a su estado inicial». |
| 1:30-1:55 | Filtrar Alive/Dead y navegar a la última página. | «La tabla recibe filas y columnas sin conocer el dominio; el servicio pide al servidor la página y el filtro seleccionados». |
| 1:55-2:25 | Abrir View/More y desplegar Episodes. | «La ficha usa Card y conserva el objeto original. Los nombres de episodios se consultan al expandir; las URL quedan disponibles en API references». |
| 2:25-2:45 | Pulsar Delete y Cancel; repetir y confirmar. | «Table emite `actionTriggered`; la demo confirma y elimina solo de su lista local, no de la API». |
| 2:45-3:05 | Mostrar README, bitácora y, si alcanza el tiempo, tamaño móvil. | «Documenté instalación, decisiones, uso de IA y límites. El diseño responde a móvil y escritorio». |

No hace falta provocar una falla de red en el video. Si ocurre, muestra el estado de error y Retry. Antes de grabar comprueba que las fotos y la API respondan y que puedas explicar cada paso sin leer literalmente el guion.

## Preguntas frecuentes de la revisión

- **¿Qué es `ui-lib` frente a `demo-app`?** La primera expone componentes genéricos desde `public-api.ts`; la segunda implementa el caso de uso y consume la API.
- **¿Cómo llegan datos a la tabla?** `RecursosService` solicita JSON con `HttpClient` y actualiza signals; `filas-tabla.ts` prepara la presentación y `AppComponent` pasa `rows` y `columns` a `ui-table`.
- **¿Para qué son `input()`, `output()` y `model()`?** Recibir datos, emitir acciones y mantener un valor de dos vías, respectivamente. `ui-select` usa `model()` para `value`.
- **¿Qué hacen standalone y OnPush?** El componente declara sus dependencias sin módulos y Angular reduce la comprobación de cambios cuando cambian sus entradas, signals o eventos.
- **¿Por qué el servicio maneja el estado?** Centraliza filtros, carga, errores y peticiones; los componentes no duplican esas decisiones ni hacen HTTP directo.
- **¿Qué pasa al cambiar rápido de página?** Se cancela la petición anterior; fallos transitorios tienen reintentos limitados. Los botones se bloquean durante la carga.
- **¿Por qué la eliminación no llega al servidor?** La API pública es de lectura para esta prueba. El contrato exigido es emitir `delete` con la fila; la demo añade confirmación y eliminación local.
- **¿Cómo se muestra el detalle sin acoplar Card?** La app proyecta su contenido dentro de `ui-card`; Card solo conoce título, elevación y contenido proyectado.
- **¿Qué hiciste con ayuda de IA?** Explica con honestidad las propuestas aceptadas, los cambios que hiciste y cómo validaste el resultado; el historial y la bitácora registran ese proceso.

## Antes de enviar

- Confirmar que el enlace de GitHub abre y contiene el último commit aprobado; `dist/` y `node_modules/` no se suben.
- Revisar que el video se reproduzca, muestre la interfaz y tenga audio comprensible.
- Adjuntar o enlazar lo que exija el PDF y responder al mismo correo del proceso dentro del plazo indicado.
- Según el correo recibido, otorgar acceso a los archivos a la dirección indicada por RR. HH. Verificar destinatario y permisos antes de enviarlos.
