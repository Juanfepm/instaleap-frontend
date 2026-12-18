# Bitácora de desarrollo

## 16 de diciembre de 2026 — Preparación del entorno

- Se creó el repositorio local y se vinculó con el repositorio GitHub indicado por el candidato.
- Se eligió Angular 21 por su compatibilidad con Node.js 24 y las APIs modernas solicitadas. Se mantiene Tailwind CSS v3 y el modo estricto de TypeScript.
- Se preparó el workspace con `ui-lib`, `demo-app`, sus archivos de configuración y las carpetas de los cuatro componentes. La librería aún no contiene los componentes de la prueba.
- La red del entorno de asistencia no permite acceder al registro de npm. Las dependencias deben instalarse en la terminal del equipo y se verificará la compilación antes de avanzar.
- Se conservaron las convenciones de código del candidato y se adoptaron prácticas complementarias relevantes sin cambiar la estructura exigida por la prueba.

### Asistencia de IA

Los prompts iniciales autorizados y el resumen de las decisiones se encuentran en `PROMPT_HISTORY.txt`. La IA ayudó a configurar la arquitectura inicial y a delimitar las buenas prácticas al alcance de la prueba; la instalación y la validación de funcionamiento todavía están pendientes.

## Validación de la configuración inicial

- Las dependencias se instalaron y `npm run build` compiló correctamente la librería y la demo. npm generó `package-lock.json`.
- El servidor de desarrollo falló en la optimización de dependencias de Vite. Se probó desactivar `prebundle`: Angular compiló y el servidor respondió correctamente. Se dejó la opción desactivada únicamente en la configuración de desarrollo, sin cambiar las dependencias.

## 17 de diciembre de 2026 - Diseño Mobile First

- Se analizaron las referencias visuales del candidato y se ajustó su propuesta: tabla para cada recurso, selectores de navegación y filtro, ficha de detalle con tarjeta y acciones View/Delete, conservando la estética espacial.
- Se generaron mockups de las vistas, fichas y estados. Se documentó el sistema visual en `DESIGN_SYSTEM.md`, incluyendo tokens, tipografía, medidas, adaptación y accesibilidad.
- Con IA se generaron el fondo decorativo y una imagen de título original, ambos PNG reutilizables en todas las resoluciones, y el mockup de carga, vacío, error y confirmación. Se verificó la transparencia del título y se configuró Angular para servir los recursos de la demo.
- Se compararon los mockups con los requisitos y los colores acordados, separando las mejoras opcionales de los contratos obligatorios. La programación de la interfaz y su validación interactiva quedan pendientes.
- Se ejecutó `npm run build`: compilaron la librería y la demo, y los dos PNG se copiaron sin cambios a `dist/demo-app/browser/assets/images` (hashes verificados).

## 17 de diciembre de 2026 - Maquetación móvil y propuesta HD

- Se preparó una maqueta aislada en `docs/mockups/maquetacion.html`, con datos de muestra, filtros, tablas, fichas y estados de interacción. No se modificó la aplicación Angular ni se aplicaron sus variables globales.
- Se compusieron diez vistas móviles y diez mockups HD de 1280 × 720 px usando los PNG existentes, medidas y paleta acordada. Se centró el fondo móvil para mejorar la lectura del título, y se compactaron las filas y el encabezado de HD.
- Se comprobó la sintaxis del HTML, CSS y JS, las rutas y la lógica de los estados con DOM simulado. La apertura en Opera fue visible por el título de la ventana; la inspección del contenido local y las capturas en navegador no estuvieron disponibles. Los mockups HD son composiciones gráficas independientes y queda pendiente verificar la UI en un navegador real.
- Se actualizó la convención de código de proyecto: identificadores internos, comentarios y descripciones de commits en español, conservando nombres requeridos por el PDF, API y librerías.

## 17 de diciembre de 2026 - Corrección de la maquetación y jerarquía visual

- Se releyeron las secciones 2, 3 y 4 del PDF: la tabla genérica es obligatoria; las columnas son decisión del candidato. La acción delete debe emitir el registro y tener confirmación; eliminar realmente el registro local es opcional.
- Se separó el wireframe semántico sin datos (`maquetacion.html`) del prototipo interactivo (`prototipo-visual.html`). Se asignaron IDs únicos a los contenedores estructurales y clases a elementos repetidos.
- Se aumentaron las fotos de personajes a 72 px móvil, 88 px HD y 96 px Full HD. Se añadieron tres dummies grises reutilizables; el prototipo vincula las fotografías de la API y los montajes sin conexión usan el respaldo.
- Se centraron los iconos mediante flex/grid y se limitó el desplazamiento de los registros al contenedor de tabla, con cabecera sticky y filtros siempre visibles. Se regeneraron las diez vistas móviles, cuatro estados y diez mockups HD.
- Se verificaron la sintaxis, IDs, rutas, breakpoints, CSS de desplazamiento y lógica de interacción del prototipo con DOM simulado. Sigue pendiente una verificación visual en navegador real; no se han iniciado los componentes Angular ni aplicado variables CSS globales.
- `npm run build` terminó correctamente y los tres dummies se copiaron al resultado de compilación con hashes idénticos.


## 17 de diciembre de 2026 — Cierre de planeación visual

- Se reorganizó la tabla móvil: foto/nombre, datos agrupados con etiquetas
  y acciones. Personajes muestran estado y especie; ubicaciones tipo y
  dimensión; episodios código, fecha y cantidad de personajes. More y los
  tres puntos indican que hay más campos disponibles en la ficha.
- Se mantuvo la distribución HD, los filtros visibles y los tamaños de
  imágenes. El wireframe y los veinte mockups se actualizaron. Se descargaron
  avatares de ejemplo desde la API pública para los montajes, sin duplicarlos
  como recursos de la aplicación.
- Se guardaron Inter en cuatro pesos y Rubik Wet Paint Regular, con sus
  licencias OFL. El prototipo y los mockups utilizan Inter local. Las
  variables y estilos globales Angular aún no cambian.
- Se registraron los prompts 007 y 008 con autorización expresa y se añadió
  `docs/VALIDACION_PRUEBA.md` para distinguir los requisitos implementados,
  diseñados y pendientes.
- La comprobación del prototipo con DOM simulado pasó; se dejó el script
  en `docs/mockups/comprobar-maqueta.cjs`. Se revisaron las composiciones
  visuales. La validación en navegador real sigue pendiente.
- `npm run build` compiló ambos proyectos; los 13 archivos de assets llegaron
  al resultado de la compilación con hashes SHA-256 idénticos. Se incluye
  el lockfile para reproducir la instalación.


## 17 de diciembre de 2026 — Capa de datos y consumo de la API

- Se abrió la fase de datos según el prompt 009 autorizado. Se consultó
  la documentación REST y se probaron los endpoints reales; corresponden
  a character, location y episode. La API existente es de lectura, sin
  necesidad de montar otro servidor o una base de datos.
- Se definieron los modelos TypeScript con los campos originales, incluyendo
  referencias, listas de URLs, metadatos y paginación. El servicio
  RecursosService centraliza las peticiones mediante HttpClient y signals.
- Se decidió solicitar una página de hasta 20 resultados por vez; se
  conservan los metadatos para cambiar de página más adelante. Los cambios
  de recurso/filtro reinician la página y cancelan peticiones anteriores.
  Un 404 con el mensaje de ausencia de coincidencias se transforma en
  estado vacío; otros fallos conservan el estado de error. Se fijó un
  timeout de 15 segundos para evitar una espera indefinida.
- Se configuró el inicio automático de Characters mediante
  provideAppInitializer, sin bloquear el renderizado. No se modificaron
  los estilos, las plantillas ni los componentes de ui-lib.
- Se añadieron comprobaciones reproducibles sin dependencias nuevas:
  npm run test:api y npm run test:api:real. Cinco pruebas pasaron,
  incluida la consulta externa mediante HttpClient y FetchBackend.
  Se comprobó HTTP 200 y CORS permitido para el origen localhost:4200.
  TypeScript estricto pasó; ui-lib compiló, pero no se pudo confirmar
  la compilación completa de demo-app por una restricción del entorno
  sobre posible telemetría durante el build. Queda probar el navegador.
- Los cambios se mantienen locales a la espera de visto bueno del usuario.


## 17 de diciembre de 2026 — Estilos globales y base visual

- Se trasladó el sistema de diseño definitivo a styles.css: paleta,
  variables semánticas, cinco fuentes locales, radios, espaciados y foco
  visible. Tailwind v3 referencia las variables en vez de duplicar valores.
- Se construyeron header, main, filtros, resultados y footer en AppComponent
  con el fondo y título existentes. Se mantienen IDs descriptivos y la
  estructura Mobile First. Los filtros provisionales están deshabilitados
  y los resultados quedan reservados para los componentes de ui-lib.
- No se conectó ningún dato al HTML ni se modificó RecursosService; la
  consulta inicial de la API sigue independiente. Los datos de muestra
  se incorporarán al probar los componentes.
- El compilador Angular (ngc --noEmit) aceptó la plantilla y TypeScript.
  Se comprobó mediante PostCSS la generación de Tailwind, tokens,
  breakpoints, rutas de recursos, IDs y etiquetas de formulario. Falta
  verificar el navegador real y la compilación completa con la CLI.
- No se añadieron dependencias ni se creó un commit. El siguiente paso
  es implementar ui-button con su contrato obligatorio y probarlo de
  manera aislada.


## 17 de diciembre de 2026 — Refactorización del HTML y CSS

- Se aplicó el prompt 010: trasladar los grupos extensos de utilidades a
  reglas CSS descriptivas, reutilizar una clase para ambos selectores y
  dejar las utilidades Tailwind claras de distribución en la plantilla.
- Se conservaron todos los IDs anteriores, los textos, las etiquetas y los
  atributos. Se añadieron dos IDs descriptivos al título y enlace del pie.
  El número de referencias a clases en la plantilla bajó de 143 a 22;
  el máximo por elemento pasó de 13 a 3.
- El compilador Angular y la generación de Tailwind pasaron. Se inspeccionó
  la pantalla real en 320 × 568, 390 × 844, 1280 × 720 y 1920 × 1080 px;
  se verificaron la distribución de filtros, los recursos, el pie y el
  contenedor con scroll. Se mantiene el mensaje de construcción.
- Se aplicó el prompt 011: comentarios de referencia al final de los seis HTML/CSS
  propios, para indicar la conexión entre los archivos: de dónde reciben estilos,
  qué variables consumen y a qué elementos HTML se aplican. La aclaración
  del usuario sustituyó las referencias generales por rutas y ejemplos internos.
- El servicio de datos y la librería siguen sin cambios. Se documentó
  la nueva convención para las próximas plantillas. No se hizo commit.

## 17 de diciembre de 2026 - Componente ui-button

- Se implementó el primer componente de ui-lib con inputs/outputs de signals,
  standalone, OnPush, botón nativo, variantes/tamaños y estados de bloqueo.
  Se eligieron primary y md por defecto; label es una entrada obligatoria.
- El componente conserva la paleta, radios y medidas del sistema de diseño,
  con estilos encapsulados y tokens de respaldo para otras aplicaciones.
  Se mantuvieron las anotaciones de conexión de HTML/CSS y la API pública.
- La demo contiene ocho ejemplos temporales y un contador de clicked;
  todavía no conecta el servicio. Se añadió npm run test:button sin nuevas
  dependencias: tres pruebas de lógica y contrato del paquete compilado,
  incluidas entradas simuladas de disabled y loading.
- La librería compiló, ngc aceptó la demo, pasaron los tres tests de botón y
  cuatro del servicio de datos, y se verificaron las utilidades de Tailwind.
  El servidor 4200 mostraba la versión previa y el arranque de prueba en
  4201 terminó durante el build. Queda pendiente validar la nueva vista
  en un navegador, tanto móvil como escritorio.
- Se conserva el trabajo local para el visto bueno. El siguiente componente
  será ui-card; no se modificó el historial de prompts en esta fase.

## 17 de diciembre de 2026 - Componente ui-card

- Tras la aprobación del usuario, se creó el commit 320bfbd de ui-button.
  El push desde el asistente falló por autenticación de Git; el usuario
  realizó el push y se comprobó que main quedó al día con origin/main.
- Se implementó CardComponent standalone y OnPush. El título es obligatorio,
  subtitle acepta null y elevation tiene flat como valor por defecto. El
  encabezado usa un botón nativo para emitir headerClicked con ratón/teclado.
- La plantilla incorpora ng-content para permitir texto, otros componentes
  o contenido de tablas sin acoplar la tarjeta a los datos de la demo. El
  panel de resultados real usa outlined; las muestras internas usan flat y
  raised. Se movieron los estilos del panel a Card, conservando su estructura
  y el contenedor independiente de scroll de la aplicación.
- Se mantuvieron tokens, fallbacks, convenciones de nombres en español y
  comentarios de conexiones HTML/CSS. No se cambiaron los servicios de datos.
- Pasaron npm run build:lib, ngc --noEmit para la demo, npm run test:card
  (3), npm run test:button (3) y npm run test:api (4). También se verificaron
  las utilidades generadas por Tailwind, los tokens y los IDs únicos.
  La nueva vista se debe comprobar en el navegador con ng serve actualizado.
- Se conserva el código de ui-card local hasta que el usuario lo apruebe.
  No se añadió un prompt al historial al tratarse de la aprobación del paso anterior.

## 17 de diciembre de 2026 - Componente ui-select

- Tras el visto bueno del usuario se creó el commit fc769dd para ui-card.
  El push automático falló por acceso a las credenciales, pero main y
  origin/main quedaron sincronizados posteriormente.
- Se implementó SelectComponent standalone y OnPush con inputs de signal,
  model de string o null, y selectionChange con el objeto completo. Se eligió
  un select nativo por su soporte de teclado y dispositivos móviles.
- El placeholder ocupa el índice cero; se distingue de las opciones reales
  incluso si su valor es la cadena vacía, como All statuses. El selector no
  emite cambios durante loading/disabled ni al elegir el mismo valor.
  Se conserva la flecha centrada, el spinner, los tokens y el mínimo de 44 px.
- Resource y Status son ahora ui-select con opciones estáticas y signals
  locales; el primero cambia el título, reinicia y deshabilita Status cuando
  corresponde. No se modificó ni conectó RecursosService. Los ejemplos de
  placeholder y loading y el indicador de selectionChange son temporales.
- Compilación de ui-lib, ngc --noEmit de demo-app y 14 pruebas de lógica
  (4 select, 3 card, 3 button, 4 API) correctas. Se comprobó el CSS generado,
  los tokens, IDs únicos y eliminación del selector provisional. La instancia
  de localhost aún mostraba el código de ui-card; se solicitó reiniciar para
  revisar la nueva interfaz y la vinculación de eventos en el navegador.
- Sin nuevas dependencias. Select queda local hasta aprobación; el siguiente
  componente es ui-table. El mensaje del usuario continúa el plan aprobado,
  por lo que no se añadió como entrada independiente al historial de prompts.

## 17 de diciembre de 2026 - Componente ui-table

- Tras el visto bueno de ui-select se creó el commit f62e3eb. Se comprobó
  que main y origin/main están sincronizados.
- TableComponent genérico, standalone y OnPush recibe columnas y filas
  tipadas, carga, mensajes de vacío/error y emite actionTriggered con el
  registro completo. Usa una tabla HTML nativa y permite plantillas de celda
  y visibilidad por resolución sin acoplar la biblioteca a la API.
- La aplicación utiliza muestras locales de Characters, Locations y Episodes
  para probar la tabla y sus filtros. Se añadieron los dummies, columna de
  detalles móvil, acciones More/View y Delete, y un control temporal de
  estados. Las acciones solo notifican el registro; no lo eliminan ni abren
  diálogos todavía. No se modificó RecursosService.
- Se verificaron la compilación de la librería, ngc de la demo y 18 pruebas
  de lógica (4 table, 4 select, 3 card, 3 button y 4 API). No hay nuevas
  dependencias.
- En localhost se probaron los tres recursos, el filtro Dead, carga con cinco
  skeletons, error, ausencia de resultados, recuperación y eventos View/Delete.
  Se comprobaron 320 × 568, 390 × 844, 1280 × 720 y 1920 × 1080 sin desborde
  horizontal. Los botones miden 44 × 44 px; la cabecera es sticky y el scroll
  de los registros no desplaza los filtros. Se compactó el encabezado en
  pantallas móviles de poca altura.
- Queda local para revisión. La próxima fase conecta el servicio de datos a
  los cuatro componentes y desarrolla el detalle y la confirmación. El
  mensaje del usuario aprobó continuar el plan; no se añadió otro prompt.

## 17 de diciembre de 2026 - Integración de API y frontend

- Tras el visto bueno de ui-table se creó el commit 154b523. El intento de
  push automático falló por la autenticación del entorno, pero main y
  origin/main se comprobaron sincronizados posteriormente.
- AppComponent inyecta RecursosService; recurso, filtro, carga, error,
  registros y paginación provienen del servicio. selectionChange delega
  los cambios. Se sustituyeron muestras-tabla.ts y sus controles temporales
  por filas-tabla.ts, que adapta cada resultado y conserva el JSON original.
- Las fotos de Characters proceden de la API y usan un dummy si fallan.
  Prev/Next, Retry y Reset filter reutilizan ui-button. Los filtros y los
  controles de página permanecen fuera del scroll; al consultar se reinicia
  su posición. No se cambió el servicio ni los contratos de ui-lib.
- En navegador: los tres recursos y filtros reales, primera y segunda
  páginas, imágenes y retorno a la primera página comprobados. Se observó
  un fallo transitorio de Locations y se recuperó con Retry; se verificaron
  los cinco skeletons durante la carga. Se revisaron los cuatro tamaños
  pactados y se compactaron espacios en móviles de altura reducida.
- Cuatro pruebas de integración con respuestas controladas pasaron. Cubren
  adaptación, datos originales, navegación, vacío/error/reintento, selección
  y respaldo visual; no necesitan conexión. El código usa las dependencias
  existentes. Pasaron las 22 pruebas acumuladas, ngc --noEmit, Tailwind,
  tokens e IDs únicos. build:lib terminó correctamente. La compilación de
  producción de demo-app en el entorno de asistencia salió con código
  -1073741819 (también con un worker) sin diagnóstico Angular; debe
  verificarse el build completo desde la terminal del usuario. La vista
  de desarrollo respondió correctamente con datos reales.
- El usuario aprobó continuar el plan; no se añadió otra entrada al historial
  de prompts. Los cambios de integración permanecen locales para revisión.
  Pendientes: modal de detalle con todos los campos y confirmación de Delete.

## 17 de diciembre de 2026 - Ajuste de espacio y paginación

- PROMPT 012 autorizado. Reducir espacios verticales para recuperar filas
  visibles; título centrado con subtítulo debajo. Los filtros quedan fijos.
- El paginador se movió después del último registro, centrado dentro del
  contenedor desplazable. Al navegar, el listado vuelve arriba y recibe foco.
- Tokens CSS locales para densidad de tarjeta, selector y tabla; miniaturas
  ajustadas a la altura y botones de 44 px conservados. Fecha de episodio
  abreviada en móvil, sin modificar el registro original.
- Verificación de tres recursos en siete resoluciones (320 × 568 hasta
  1920 × 1080): al menos tres filas completas al entrar, sin desborde de la
  página. Paginación comprobada, incluidos retorno al inicio y cambio de foco.
- Las 22 pruebas y ngc --noEmit pasaron. Cambios locales para revisión.

## 17 de diciembre de 2026 - Detalle y confirmación

- Se creó 42380a5 para la integración y el ajuste visual aprobados.
- View/More abre ficha con todos los campos originales; Delete abre diálogo
  de confirmación y retira el registro solo de la lista local.
- Se verificó Cancel, Escape, foco al salir, listas largas con scroll interno
  y vista de 390 × 740 px sin desborde. Pasaron cuatro pruebas dirigidas de
  integración y la compilación de plantillas con ngc --noEmit.
- La ficha utiliza ui-card proyectada dentro de un diálogo semántico. Se
  agrupa en un commit separado para retomar el trabajo al día siguiente.

## 18 de diciembre de 2026 - Comprobación de cierre

- Se comprobó que `main` y `origin/main` están sincronizados en ebd9a66.
- `npm run build` finalizó con código 0: ui-lib y demo-app de producción.
  La salida web está en `dist/demo-app/browser/`.
- Se actualizó la validación y se preparó una guía de video y entrega.
  El video y el envío corresponden al candidato; esta documentación queda
  local para revisión antes de un nuevo commit.

## 18 de diciembre de 2026 - Mejoras finales (PROMPT 013)

- Se unificó el borde de View, se trasladó la X al encabezado y se dejó
  Origin/Location como nombres; referencias completas disponibles al desplegar.
- Se añadieron primera/última página y controles sincronizados en la parte
  superior y al final. Episodes muestra la cantidad y solicita los nombres
  al desplegar, en una consulta agrupada con caché.
- Se mejoró el estado de error y se implementaron reintentos limitados para
  la API y las imágenes fallidas, preservando la eliminación local.
- Se validó la ficha, la navegación a los extremos y episodios reales en
  navegador. Las pruebas dirigidas de API, Card/Table e integración, la
  compilación de librería y ngc --noEmit pasaron. Pendiente confirmar build
  completo de producción de esta revisión; no se ejecutaron pruebas ajenas.
- Se actualizaron la maquetación, el prototipo y los mockups móviles/HD,
  incluidos estados de carga/error y episodios desplegados. El usuario pidió
  no registrar un nuevo prompt para esta actualización documental.
- Todo queda local, sujeto a revisión y aprobación del candidato.
