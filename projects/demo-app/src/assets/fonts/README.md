# Tipografías de la demostración

Archivos de distribución de Google Fonts, disponibles localmente para que la interfaz no dependa de una CDN.

| Fuente | Archivos | Uso |
| --- | --- | --- |
| Inter | Inter-Regular.ttf (400), Inter-Medium.ttf (500), Inter-SemiBold.ttf (600), Inter-Bold.ttf (700) | Texto, etiquetas, datos y controles |
| Rubik Wet Paint | RubikWetPaint-Regular.ttf (400) | Títulos temáticos de texto, solo si hacen falta |

El título ilustrado principal es `resource-title.png`; no depende de Rubik Wet Paint.

Fuentes y licencias originales:
- Inter: https://fonts.google.com/specimen/Inter — [SIL Open Font License 1.1](OFL-Inter.txt).
- Rubik Wet Paint: https://fonts.google.com/specimen/Rubik+Wet+Paint — [SIL Open Font License 1.1](OFL-RubikWetPaint.txt).
- Distribución: CSS de Google Fonts y archivos TTF de fonts.gstatic.com, sin modificar.
- Licencias: archivos OFL de los directorios `ofl/inter` y `ofl/rubikwetpaint` del repositorio google/fonts.

El prototipo visual carga Inter mediante `@font-face` con rutas locales. En Angular aún no se han definido las reglas globales: se hará durante la implementación, utilizando los pesos previstos en el sistema de diseño.
