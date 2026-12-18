# Sistema de diseño — Rick & Morty Resource Explorer

**Versión 1.3 · 17 de diciembre de 2026**

Este documento reúne las decisiones visuales de la demo de la prueba técnica de Instaleap. Es la referencia para programar la interfaz sin tener que recuperar la conversación. Los mockups orientan la apariencia; el PDF determina los requisitos funcionales. No es una modificación de los contratos de la librería.

## 1. Concepto y alcance

- Mobile First: empezar por una vista de 390 px de ancho y asegurar funcionamiento desde 320 px. Ampliar información y distribución cuando haya más espacio; mantener las mismas funciones.
- Estética espacial: azul noche, verde portal, estrellas discretas, planetas, asteroides y curvas orgánicas en las esquinas. Las áreas de información serán oscuras y legibles.
- Usar como inspiración la paleta de la serie y la organización de las fan pages, sin replicar sus diseños ni su logotipo oficial.
- La demo inicia en **Characters**. Los selectores **Resource** (Characters, Locations, Episodes) y **Status** (All statuses, Alive, Dead, Unknown) son la navegación y el filtro. El filtro de estado solo se aplica a Characters; en los demás recursos se deshabilita y explica el motivo.
- Las tres vistas conservan el mismo encabezado, selectores, tarjeta de resultados, tabla y acciones. No se requiere una pantalla de inicio independiente, carrusel de personajes ni reproducción de episodios.
- Los textos de interfaz se plantean en inglés, como los contratos de la prueba y los mockups. La documentación se mantiene en español.

## 2. Paleta de colores y variables CSS

Valores de referencia exactos para la implementación. Los archivos PNG contienen variaciones pictóricas: sus píxeles no sustituyen estos tokens.

| Variable | Hex | Uso |
| --- | --- | --- |
| `--color-espacio` | `#15192D` | Fondo principal y texto sobre botones claros |
| `--color-superficie` | `#222A43` | Tarjetas, tablas, modales y campos elevados |
| `--color-portal` | `#A6D54A` | Color primario: botones, bordes activos, estado Alive |
| `--color-portal-oscuro` | `#2D8A50` | Sombras del verde y detalles decorativos; no texto pequeño sobre fondo oscuro |
| `--color-turquesa` | `#10ABC1` | Acción View, foco, detalles secundarios |
| `--color-hielo` | `#B2DDEB` | Subtítulos y acentos suaves |
| `--color-morty` | `#F8EB77` | Detalles de ilustración, acento cálido opcional |
| `--color-salmon` | `#F5B99C` | Decoración y acentos cálidos |
| `--color-coral` | `#E88B7B` | Dead, advertencia, botón Delete y error |
| `--color-naranja` | `#F59429` | Detalle decorativo de planetas u objetos |
| `--color-lavanda` | `#B393CD` | Órbitas y acentos secundarios |
| `--color-blanco` | `#F7F9F0` | Texto principal |
| `--color-gris` | `#B6C2D2` | Texto secundario, Unknown |

### Tokens funcionales

Los siguientes nombres permiten mantener la semántica, incluso si posteriormente se ajusta la paleta:

```css
:root {
  --color-espacio: #15192D;
  --color-superficie: #222A43;
  --color-portal: #A6D54A;
  --color-portal-oscuro: #2D8A50;
  --color-turquesa: #10ABC1;
  --color-hielo: #B2DDEB;
  --color-morty: #F8EB77;
  --color-salmon: #F5B99C;
  --color-coral: #E88B7B;
  --color-naranja: #F59429;
  --color-lavanda: #B393CD;
  --color-blanco: #F7F9F0;
  --color-gris: #B6C2D2;
  --color-fondo: var(--color-espacio);
  --color-panel: var(--color-superficie);
  --color-texto: var(--color-blanco);
  --color-texto-secundario: var(--color-gris);
  --color-primario: var(--color-portal);
  --color-secundario: var(--color-turquesa);
  --color-peligro: var(--color-coral);
  --color-alive: var(--color-portal);
  --color-dead: var(--color-coral);
  --color-unknown: var(--color-gris);
  --color-borde: #50617A;
  --color-skeleton: #64768C;
  --color-overlay: rgba(8, 12, 23, 0.72);
}
```

Los tres últimos son auxiliares añadidos para divisores, carga y fondo de modal. Distribución orientativa: 70 % superficies oscuras, 20 % texto y 10 % acentos. Los botones rellenos en verde o coral llevan texto azul noche, no blanco. Los botones secundarios pueden llevar borde turquesa y texto blanco.

### Contraste

Relaciones aproximadas calculadas para los colores sólidos:

| Texto o acento | Sobre espacio | Sobre superficie |
| --- | ---: | ---: |
| Blanco | 16.35:1 | 13.35:1 |
| Portal | 10.12:1 | 8.27:1 |
| Turquesa | 6.30:1 | 5.15:1 |
| Hielo | 11.94:1 | 9.75:1 |
| Coral | 6.96:1 | 5.68:1 |
| Gris | 9.63:1 | 7.86:1 |

El objetivo mínimo es 4.5:1 para texto normal. El verde oscuro, los colores decorativos y los divisores no se usarán como único indicador de interacción. Verificar también el contraste real de estados hover, foco y campos deshabilitados cuando estén implementados.

## 3. Tipografía

| Elemento | Fuente | Tamaño móvil | Tamaño escritorio | Peso / altura de línea |
| --- | --- | ---: | ---: | --- |
| Título visual | Imagen original `resource-title.png` | ancho máx. 224 px | 216 px HD / 300 px Full HD | Altura automática, centrado |
| Título temático en texto (solo si hace falta) | Rubik Wet Paint | 24–28 px | 32–36 px | 400 / 1.2 |
| Subtítulo Resource Explorer | Inter | 12 px (11 px en móvil bajo) | 14 px | 600, centrado debajo del logo |
| Títulos de sección | Inter | 18-22 px | 24 px | 700 / 1.25 |
| Título de diálogo | Inter | 20 px | 24 px | 700 / 1.3 |
| Etiquetas, botones y datos | Inter | 16 px | 16 px | 500–600 / 1.5 |
| Encabezados de tabla / texto secundario | Inter | 14 px | 14–16 px | 400–600 / 1.5 |

`--fuente-titulo: "Rubik Wet Paint", system-ui, sans-serif;`

`--fuente-texto: "Inter", system-ui, "Segoe UI", sans-serif;`

La imagen del título usa lettering original de inspiración temática, no reproduce una fuente exacta. Rubik Wet Paint e Inter están guardadas localmente en `projects/demo-app/src/assets/fonts/`, con licencias SIL Open Font License. Inter se usa en las cuatro variantes de peso (400, 500, 600, 700) en el prototipo y los mockups; Rubik Wet Paint se reserva para títulos temáticos en texto, mientras el título principal conserva la imagen. Las fuentes y sus variables globales ya están declaradas en `projects/demo-app/src/styles.css`. Inter se aplica al texto y Rubik Wet Paint queda disponible para títulos temáticos; el título principal conserva la imagen. Mantener tipografía sans-serif para tablas, formularios, texto largo y controles. No usar letras decorativas en datos.

## 4. Medidas y formas

Trabajar con una escala de 4 px: `4, 8, 12, 16, 24, 32, 48`. Usar unidades relativas para texto y el sistema de espaciado de Tailwind; las medidas son referencias equivalentes en píxeles.

| Token / elemento | Valor |
| --- | --- |
| `--espacio-xs` | 4 px |
| `--espacio-sm` | 8 px |
| `--espacio-md` | 12 px |
| `--espacio-lg` | 16 px |
| `--espacio-xl` | 24 px |
| `--espacio-2xl` | 32 px |
| `--radio-sm` | 8 px (miniaturas, cabecera de tabla, indicadores) |
| `--radio-md` | 12 px (campos, botones y acciones) |
| `--radio-lg` | 16 px (tarjetas y diálogos) |
| `--radio-pill` | 999 px (indicadores redondos, solo cuando corresponda) |
| `--alto-control` | 44 px mínimo (controles accionables) |
| `--borde-fino` | 1 px (separadores y bordes neutros) |
| `--borde-acento` | 2 px (paneles, controles activos y botones outline) |
| `--ancho-contenido` | 1200 px máximo |
| `--ancho-dialogo` | 640 px máximo para detalle; 420 px para confirmación |

**Espacios:** margen horizontal móvil de 16 px y de escritorio de 24–32 px. Separación vertical de 8 px (4 px con altura de hasta 650 px). Relleno de la tarjeta de resultados de 8 px en móvil y 12 px en escritorio. Altura mínima de fila de 100 px en móvil, 88 px HD y 104 px Full HD (96 px en móvil muy estrecho y bajo); puede crecer para evitar recortes. El nombre se coloca debajo de la imagen en móvil y al lado en escritorio. Los componentes reutilizables conservan sus valores por defecto; la demo ajusta su densidad con propiedades CSS locales.

| Elemento | Móvil desde 360 px | HD (1280 × 720) | Full HD (1920 × 1080) |
| --- | ---: | ---: | ---: |
| Foto de personaje | 72 × 72 px | 76 × 76 px | 88 × 88 px |
| Dummy planeta / bobina | 64 × 64 px | 64 × 64 px | 76 × 76 px |
| Imagen de ficha de detalle | 104 × 104 px | 128 × 128 px | 144 × 144 px |
| Botón de acción | 44 × 44 px | 44 × 44 px | 44 × 44 px |
| Icono de acción | 22 × 22 px | 22 × 22 px | 22 × 22 px |

Para móviles de 320–359 px o de altura hasta 780 px, la foto se reduce a 64 px y el dummy a 56 px; si coinciden ancho menor a 360 px y altura de hasta 650 px, ambos miden 52 px. Los tokens globales de colores, espaciados, radios y tipografía están definidos en styles.css. Las fechas de episodios se abrevian en móvil sin alterar la fecha original.

**Formas:** bordes de acento verde, esquinas redondeadas uniformes; sombras suaves en paneles elevados. Las formas orgánicas se reservan para la ilustración de fondo, no para controles, columnas o cajas. Sin brillo intenso ni degradados que dificulten la lectura.

## 5. Diseño responsivo

Tomar los breakpoints de Tailwind v3, sin crear una segunda escala:

| Ancho | Distribución |
| --- | --- |
| Base: 320–639 px | Una columna, encabezado compacto, selectores apilados (lado a lado con altura de hasta 780 px), tabla con nombre y foto/dummy, datos agrupados, acciones More y Delete, modal casi a todo el ancho. |
| `sm`: desde 640 px | Aumentar márgenes a 24 px; si caben los dos selectores, colocarlos lado a lado. |
| `md`: desde 768 px | Selectores en una fila y más espacio para los datos; mayor relleno de tarjeta. |
| `lg`: desde 1024 px | Contenedor centrado, tabla más ancha y columnas complementarias según recurso. Modal centrado con ancho máximo. |
| `xl`: desde 1280 px | Mantener ancho de contenido máximo de 1200 px; aprovechar el espacio lateral para la ilustración. |
| `2xl`: desde 1536 px | No estirar indefinidamente el contenido; conservar el ancho de lectura. |

**Desplazamiento:** la aplicación ocupa `100dvh`; el encabezado, los filtros, el título de resultados y el pie permanecen visibles. El panel de resultados usa flex y `min-height: 0`, y solo `#contenedor-tabla` tiene `overflow: auto` para los registros. La cabecera de la tabla permanece fija dentro de ese contenedor con `position: sticky; top: 0`. El desplazamiento horizontal, si es inevitable en teléfonos estrechos, queda dentro de la tabla y no en el body. Al cambiar el recurso o filtro, volver al inicio de la lista. Mantener las acciones accesibles; permitir que nombres largos envuelvan. Los datos complementarios que no quepan en móvil continúan disponibles mediante More (acción View). Probar 320, 390, 768, 1280 y 1920 px, además de zoom y pantallas de poca altura. No esconder botones obligatorios. Los modales pueden desplazar sus propias fichas de forma independiente. Excepción de accesibilidad: en alturas de 480 px o menos, como pantallas en horizontal o zoom elevado, se permite desplazar también la página para evitar recortar los controles.

## 6. Pantallas y componentes

### Estructura compartida

1. Encabezado: una imagen de título, subtítulo HTML Resource Explorer.
2. Área de filtros: dos `ui-select` con sus labels visibles; separación clara.
3. `ui-card`: título del recurso y `ui-table` con datos, estado asíncrono y acciones.
4. Pie: enlace o atribución a Rick and Morty API. No mostrar texto redundante ni elementos decorativos que distraigan de los datos.

| Recurso | Columnas principales móvil | Posibles columnas adicionales con espacio | Detalle |
| --- | --- | --- | --- |
| Characters | Name (foto real o respaldo), Details (Status y Species), Actions | Status, Species, Gender, Origin | Todos los campos de la respuesta, incluida imagen, relaciones, episodios y fechas |
| Locations | Name (dummy planeta gris), Details (Type y Dimension), Actions | Type, Dimension, Residents count | Todos los campos, incluidas referencias de residentes |
| Episodes | Name (dummy bobina gris), Details (Episode, Air date y Characters count), Actions | Episode, Air date, Characters count | Todos los campos, incluidas referencias de personajes |

En móvil la tabla conserva tres columnas visibles: Name (imagen y nombre), Details (datos agrupados con etiquetas pequeñas de 12 px y valores de 13–14 px) y Actions. More acompaña al icono de tres puntos y abre la misma ficha que View en escritorio; Delete conserva su icono y su confirmación. En anchos inferiores a 360 px las acciones se apilan conservando 44 px por botón. En escritorio se separan los campos en columnas.

Los nombres, imágenes de personajes y valores reales proceden de la API, no de los ejemplos dibujados. Locations y Episodes no tienen fotografías en su respuesta: la demo proporciona los dummies grises, sin significado de datos ni interacción propia. No hay vídeos en Episodes; el triángulo de la bobina es un símbolo ilustrativo. Las referencias y listas largas en detalle pueden expandirse y desplazarse; las URLs no deben desbordar. La tabla seguirá siendo genérica: la demo decide qué imagen mostrar por recurso; la librería recibe datos o una presentación genérica de celda compatible con `TableColumn[]` y no contiene lógica específica de personajes, planetas o episodios.

### Componentes reutilizables (ui-lib)

La temática corresponde a la demo. Mantener la librería genérica, sin referencias a Rick and Morty ni acceso HTTP.

| Componente | Aspecto y comportamiento | Contrato de la prueba |
| --- | --- | --- |
| `ui-button` | Primary relleno verde, secondary outline turquesa, danger coral; focus visible, disabled y loading | label, variant primary/secondary/danger; size sm/md/lg; disabled, loading; clicked |
| `ui-card` | Flat sin sombra, raised sombra suave, outlined borde; título/subtítulo y contenido proyectado | title, subtitle, elevation flat/raised/outlined; headerClicked; ng-content |
| `ui-select` | Label visible, borde y flecha, opciones nativas, placeholder; disabled/loading distinguibles | options, label, placeholder, loading, disabled; model value string/null; selectionChange emite la opción |
| `ui-table` | Cabecera elevada, filas y separadores; acción View (ojo turquesa en escritorio; More con tres puntos en móvil), Delete (papelera coral); estados loading, vacío, error | columnas `TableColumn[]` key/header, rows genéricas, loading, emptyMessage, errorMessage; actionTriggered con action view/delete y row |

Medidas visuales sugeridas para botón: sm padding 8/12 px, md 12/16 px, lg 12/24 px; todos con área táctil mínima de 44 px en móvil. Las miniaturas aumentan según la tabla de tamaños, con radio 8 px, `object-fit: cover` y alt contextual o vacío si el nombre contiguo ya identifica. Usar iconos lineales de 22 px centrados en botones de 44 px mediante grid y place-items: center; dentro de selectores centrar el contenedor de 24 px verticalmente. Acompañar acciones solo-icono con nombres accesibles. Los indicadores Alive/Dead/Unknown combinan punto de color y texto.

### Modal de detalle

Al seleccionar More (móvil) o View (escritorio), esta ventana usa una `ui-card` para mostrar todos los campos. Fondo oscuro, un único borde verde, título y botón X dentro del encabezado; botón Close al pie. Información en etiquetas y valores; en móvil una columna, en escritorio cuadrícula de dos cuando sea apropiado. Origin y Location muestran sus nombres; Episodes muestra el total y un botón de tres puntos para desplegar los nombres y códigos de los episodios con scroll propio. Las URLs originales permanecen disponibles en API references, cerrado inicialmente, para cumplir la ficha completa del PDF. Ancho máximo de 640 px, altura máxima aproximada de 85dvh, con desplazamiento interior. El foco regresa a la acción que abrió el diálogo.

## 7. Estados de la interfaz

![Mockups móviles: carga, vacío, error y confirmación](docs/mockups/mobile-states.png)

| Estado | Apariencia | Comportamiento |
| --- | --- | --- |
| Loading | Conserva controles, título y cabecera; filas skeleton gris y texto Loading characters/locations/episodes… | Bloquear acciones no disponibles, aria-busy y mensaje de estado. No mostrar error o vacío durante la petición. |
| Empty | Panel con icono de portal o símbolo sencillo, No results found y texto contextual | Reset filter solo cuando pueda resolver el vacío; para otros recursos, mensaje sin botón innecesario. |
| Error | Icono de advertencia coral, Unable to load [resource], mensaje breve y botón Retry verde | No confundir fallo de red con colección vacía. Retry vuelve a solicitar el recurso y filtro activos. |
| Delete confirmation | Capa oscura sobre la tabla, diálogo con borde verde, icono coral y texto Delete character/location/episode? | Mostrar el nombre del registro; Cancel secundario, Delete coral. X, Escape o Cancel cierran sin aplicar cambios. Confirmar es explícito. |

Loading, empty y error son estados obligatorios de la tabla. La confirmación de eliminación también es obligatoria según la sección 4 del PDF (Feedback al usuario). Retry y Reset filter son mejoras de experiencia propuestas y se implementarán manteniendo los contratos del PDF. La API pública es de lectura: la acción Delete debe emitir `actionTriggered` con `{action:'delete', row}`; retirar el registro de la lista local tras confirmación es opcional. No se simulará un borrado en el servidor ni se prometerá persistencia. El mockup no determina por sí solo la semántica de los datos.

**Navegación de resultados:** primera, anterior, indicador, siguiente y
última página comparten la misma plantilla en el encabezado de la tarjeta
y centrada después del último registro, dentro de `#contenedor-tabla`.
Durante carga o en los límites de la colección se deshabilitan. Retry se
proyecta en el aviso de error centrado; Reset filter aparece en vacío cuando
corresponde. Al cambiar de página, el listado vuelve al inicio y recibe el
foco. En móvil se conservan los iconos y sus nombres accesibles; en pantallas
de hasta 380 × 650 px se omite el título redundante (el selector ya indica
el recurso) para recuperar espacio, sin reducir los 44 px de las acciones.

La prioridad visual del estado es carga → error → vacío → datos, sin mostrar dos resultados contradictorios. Las imágenes son referencias, no código; tamaños de controles, texto y bordes se ajustarán a los tokens.

## 8. Recursos gráficos estáticos

Archivos de la demo (un solo archivo por recurso, sin variantes por tamaño):

| Ruta relativa al proyecto | Dimensiones | Características |
| --- | --- | --- |
| `projects/demo-app/src/assets/images/space-background.png` | 1254 × 1254 px | PNG cuadrado: azul noche, centro despejado, portales y astros periféricos. Sin texto. |
| `projects/demo-app/src/assets/images/resource-title.png` | 2172 × 724 px | PNG RGBA horizontal: título Rick & Morty, fondo transparente. Lettering propio. |
| `projects/demo-app/src/assets/images/dummy-personaje.png` | 256 × 256 px | Silueta gris de respaldo cuando falta la foto. |
| `projects/demo-app/src/assets/images/dummy-ubicacion.png` | 256 × 256 px | Planeta gris genérico, sin características específicas. |
| `projects/demo-app/src/assets/images/dummy-episodio.png` | 256 × 256 px | Bobina gris con símbolo de reproducción decorativo. |

Las fuentes TTF están en [assets/fonts](projects/demo-app/src/assets/fonts/README.md): Inter Regular, Medium, SemiBold, Bold y Rubik Wet Paint Regular, junto con sus licencias OFL. El prototipo utiliza rutas locales, no una conexión a Google Fonts.

El montaje de estados `docs/mockups/mobile-states.png` no forma parte de los recursos que carga la aplicación. No usar los mockups completos como fondo ni rasterizar sus tablas, datos o textos.

### Aplicación futura

El fondo se sirve desde `assets/images/space-background.png` con color de respaldo `var(--color-fondo)`, tamaño `cover` y posición `center center` en móvil, `center top` en escritorio. En la revisión de la maquetación se prefirió centrarlo en móvil para evitar que el portal verde compita con el título. No repetir ni estirar la imagen. Se admite el recorte de la decoración periférica; la zona de lectura está despejada. Mantener paneles sólidos para que ilustración y contraste no compitan.

La imagen de título usa `width: 100%`, `height: auto` y ancho máximo de 224 px, 216 px en escritorio y 300 px en ventanas de al menos 1536 × 850 px. En altura de hasta 650 px el ancho máximo es 160 px en escritorio y 136 px en móvil; en móviles muy estrechos y bajos, 116 px. En móviles de altura de hasta 780 px usa 180 px salvo las excepciones anteriores. No recortar las letras. El texto Resource Explorer permanece en HTML debajo del logo, ambos centrados. Usar un encabezado semántico y alt="Rick & Morty" (evitar duplicar el nombre accesible si ya está en un h1).

Los iconos de portal del encabezado o del estado vacío pueden representarse con formas CSS sencillas; no es necesario añadir otro archivo. Los de advertencia, ojo, tres puntos, papelera y controles se harán con iconografía simple accesible, diferenciada de la decoración.

Los PNG son recursos generados para esta demo; se pueden optimizar más adelante si el peso o la velocidad de carga impactan el funcionamiento. No añadir fuentes, variantes o paquetes de iconos innecesariamente.

## 9. Accesibilidad y experiencia

- Etiquetas asociadas a selectores, HTML semántico, encabezados de tabla y orden de foco lógico.
- Objetivos táctiles de 44 px, foco visible mediante borde/anillo turquesa o claro, contraste suficiente.
- No indicar errores o estados exclusivamente por color; texto e icono acompañan.
- Los estados de carga y resultados se anuncian sin repetir mensajes en cada fila (`role="status"`, `aria-live`, `aria-busy` según corresponda); error relevante anunciado con `role="alert"`.
- Dialog modal con nombre accesible, foco inicial apropiado, tabulación contenida, cierre por Escape y retorno de foco. La confirmación debe favorecer Cancel como opción segura.
- Evitar animaciones fuertes; respetar `prefers-reduced-motion` si se introduce animación skeleton.
- Contenedores y texto deben soportar nombres/URLs extensos sin recortar acciones. Configurar `lang` del documento según el idioma final de UI.

## 10. Validación contra los mockups y la prueba

| Punto | Resultado de revisión del diseño |
| --- | --- |
| Tema espacial | Coincide: fondo noche, verde portal, turquesa, curvas y estrellas. El arte PNG tiene tonos ilustrados aproximados y no es idéntico al dibujo de los mockups. |
| Jerarquía y colores | Coincide: títulos verdes/claros, panel oscuro, bordes verdes, acción secundaria turquesa y destructiva coral. Aplicar los HEX exactos en CSS. |
| Formas y espaciado | Coincide con el concepto de esquinas suaves, campos y tarjetas agrupadas. Los valores en secciones 3–5 son la referencia, no una medición píxel a píxel del montaje. |
| Navegación y tabla | Coincide: dos selectores, tabla por recurso, View/Delete. Se preservan los tres recursos y los estados exigidos, sin carrusel ni vídeos. |
| Estados | Coincide: mismo encabezado y panel, skeleton, mensaje de vacío, error con acción y confirmación superpuesta. |
| Recursos adaptables | Sin texto sobre el fondo, PNG de título con transparencia y relación de aspecto conservada. El recorte del fondo variará por relaciones de aspecto. |
| Contratos Angular | El diseño contempla los cuatro componentes y su API, standalone, OnPush, inputs/outputs/model y tabla genérica. El servicio de la demo gestionará API/estado con signals, sin HTTP directo en componentes. |

Esta revisión valida las referencias visuales y los recursos estáticos, no la app aún sin implementar. Queda pendiente comprobar en navegador la adaptación real, contraste de cada estado, teclado, datos de la API, comportamiento y contratos Angular. El objetivo es primero completar lo obligatorio de la prueba y después ajustar los elementos decorativos.

## 11. Maquetación y convenciones de implementación

La maqueta estructural [maquetacion.html](docs/mockups/maquetacion.html) contiene únicamente cajas vacías con nombres de etiquetas semánticas e IDs: header, main, filtros, resultados, tabla con thead/tbody y footer. Cambia de una columna en móvil a filtros en fila y columnas adicionales en escritorio; no tiene datos, imágenes, scripts ni estilos temáticos. El archivo separado [prototipo-visual.html](docs/mockups/prototipo-visual.html) contiene CSS y JavaScript propios, datos de muestra y recursos existentes. El desplegable Prototype controls permite previsualizar estados, detalles y confirmaciones. La eliminación afecta exclusivamente a la muestra local y puede restaurarse. Ambos se abren sin un servidor Angular; los avatares de personajes del prototipo requieren conexión a la API pública para cargar, con respaldo local.

La adaptación parte de 390 px y se amplía a HD (1280 × 720 px). En Full HD (1920 × 1080 px) se conserva el contenedor máximo, la jerarquía y el número de columnas; no se crea otra variante gráfica. La maqueta no modifica los estilos ni variables globales de Angular.

Los mockups actualizados reflejan las medidas compactas de la demo implementada para mostrar más registros completos. Las fichas de detalle desplazan su contenido por dentro y mantienen las acciones de cierre accesibles. La maquetación conserva el esquema sin datos y permite abrir la estructura de la ficha con `maquetacion.html#fondo-dialogo`.

Las etiquetas y la atribución pueden llevar una pequeña superficie azul noche de respaldo para conservar contraste cuando coincidan con la decoración verde del fondo.

### Mockups maquetados

- [Wireframe móvil y HD](docs/mockups/wireframe-movil-hd.png): esquema de las cajas semánticas, IDs y único contenedor de desplazamiento.
- [Revisión móvil de once vistas](docs/mockups/revision-movil.png), composición de capturas del prototipo a 390 × 844 px por pantalla (individuales en `docs/mockups/movil/`). Incluye estados y episodios desplegados.
- [Resumen HD](docs/mockups/resumen-hd.png): montaje general de las once vistas. Los PNG completos de 1280 × 720 px están en `docs/mockups/hd/`. Son datos de muestra, no una segunda fuente de datos de la app.
- Los montajes gráficos de cierre incluyen avatares de muestra de la [API pública](https://rickandmortyapi.com/api/character) y los dummies grises correspondientes. El prototipo visual vincula las fotos de la API y usa un respaldo si fallan. La aplicación final solicitará las imágenes a partir de las URLs de la respuesta. Inter se usa tanto en el prototipo como en los montajes; los datos están abreviados para la maqueta, no para la aplicación final.

**Comprobación:** se analizó la estructura del HTML y CSS, los recursos, IDs, labels y breakpoints; se ejecutó la lógica de JavaScript en un DOM simulado para comprobar filtros, cambio de recurso, fichas, confirmación, eliminación local, restauración, navegación doble y estados. Los PNG actualizados son capturas del prototipo HTML renderizado a 390 × 844 y 1280 × 720 px en el navegador, con datos de muestra; no corresponden a capturas de la API en vivo. Se corrigieron las capturas en las que la miniatura todavía no había terminado de cargar.

Se acordó escribir en español los identificadores propios del proyecto, funciones y comentarios, y las descripciones de commits. Los nombres requeridos por el PDF, las propiedades de la API y las APIs nativas de las librerías mantienen sus nombres originales. Los textos de interfaz permanecen en inglés, según el diseño.

La revisión de alcance contra el PDF se encuentra en [docs/VALIDACION_PRUEBA.md](docs/VALIDACION_PRUEBA.md).


## 12. Traslado a Angular: base visual (historial de implementación)

- `projects/demo-app/src/styles.css` declara las cinco fuentes locales,
  la paleta, sus alias semánticos, medidas, radios y foco visible.
- `tailwind.config.js` referencia esas variables para utilizar clases como
  `bg-panel`, `border-primario`, `text-texto`, `rounded-tarjeta` y
  `max-w-contenido` sin repetir valores.
- `app.component.html` contiene header, main, filtros, resultados y footer.
  Los selectores nativos iniciales se reemplazaron por ui-select; el mensaje
  de construcción permanece mientras faltan la tabla y la integración.
- `app.component.css` contiene las reglas particulares del layout, el fondo,
  los filtros, el panel, el pie y sus media queries. Los grupos visuales
  repetidos se definen en clases propias; las utilidades cortas de Tailwind
  se conservan en HTML para Flexbox y Grid.
- No se muestran datos reales ni ficticios todavía. El servicio permanece
  independiente y conserva su consulta inicial de personajes.

Se comprobó la plantilla con el compilador Angular, la generación de
Tailwind v3, los tokens y las rutas de recursos. La base provisional se
verificó en el navegador a 320 × 568, 390 × 844, 1280 × 720 y 1920 × 1080 px.
`ui-button` ya implementa las tres variantes y tamaños, así como los
estados disabled y loading con spinner; usa los tokens acordados y el
mínimo de 44 px. La muestra temporal de la demo no modifica los mockups
finales. `ui-card` implementa las tres elevaciones, título y subtítulo
opcional, encabezado interactivo y contenido proyectado. La tarjeta
outlined reemplaza el contenedor visual del panel de resultados sin alterar
el desplazamiento previsto: el encabezado permanece fijo y el consumidor
controla el scroll de `#contenedor-tabla`. Los rellenos son 12/20/24 px
en móvil/HD/Full HD y el radio es 16 px. `ui-select` conserva el fondo,
borde, mínimo táctil de 44 px, radio de 12 px, etiqueta visible y flecha
centrada en 24 px. Durante la carga sustituye la flecha por un spinner;
los estados deshabilitados conservan contraste diferenciado. Los filtros
usan datos estáticos y siguen fuera de la zona de scroll. `ui-table`
implementa la cabecera sticky, columnas agrupadas por debajo de 768 px,
acciones de 44 px con More/View y Delete, skeleton, vacío y error. Los
dummies locales y las etiquetas de estado se renderizan en las plantillas
de la demo; las dimensiones de miniaturas siguen la tabla de medidas.
En esta fase temprana estaban pendientes la integración de datos, los
modales y las acciones definitivas. Las fases posteriores están recogidas
en el estado de validación del proyecto y en las secciones anteriores de
este documento.


### Convención de código HTML/CSS aprobada

- Utilizar clases Tailwind cortas y claras para la distribución y los
  breakpoints. No repetir cadenas extensas en varios elementos.
- Usar IDs descriptivos para contenedores únicos, y clases propias con
  guiones bajos para conjuntos de reglas reutilizables.
- Agrupar las propiedades visuales complejas en el CSS del componente,
  aprovechando las variables globales y CSS nativo. Utilizar @apply solo
  cuando realmente simplifique un patrón repetido.
- Añadir un comentario de referencias al final de los HTML y CSS escritos
  para el proyecto: archivo que los carga, archivo donde se definen los estilos
  y variables, y destino concreto de los selectores en las plantillas.
  Las notas describen conexiones internas, no un glosario general, y no
  afectan el contenido visible.
