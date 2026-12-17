# Instaleap Frontend — UI Component Library

Prueba técnica para el rol de aprendiz frontend. El workspace contiene una librería Angular de componentes reutilizables (`ui-lib`) y una aplicación de demostración (`demo-app`) que consumirá la API de Rick and Morty.

## Configuración inicial

- Angular 21, TypeScript en modo estricto y Tailwind CSS 3.
- Node.js compatible con Angular 21 (por ejemplo, versión 24).
- Dependencias locales: no es necesario instalar Angular CLI globalmente.

Desde la raíz del proyecto:

```sh
npm install
npm run build:lib
npm start
```

La aplicación se abre normalmente en `http://localhost:4200`. Para compilar ambos proyectos, ejecutar `npm run build`. Mientras se desarrolla la librería, `npm run watch:lib` reconstruye sus cambios.

## Arquitectura

- `projects/ui-lib`: componentes independientes del dominio, expuestos por `src/public-api.ts`.
- `projects/demo-app`: presentación de la demo, modelos y servicio para el estado y las consultas HTTP.
- `tailwind.config.js`: configuración de estilos compartida; escanea las plantillas de ambos proyectos.
- `PROMPT_HISTORY.txt`: prompts aprobados y razones de las decisiones.
- `DEVELOPMENT_LOG.md`: bitácora de desarrollo y uso de IA.
- `DESIGN_SYSTEM.md`: paleta, tipografía, medidas, adaptación, mockups de estados y recursos gráficos de la demo.

Esta es la base inicial; los cuatro componentes, sus contratos, la integración con la API y sus ejemplos de uso se documentarán conforme avance el desarrollo. Las dependencias ya se instalaron y se validó la compilación inicial.

## Planeación visual

- [Sistema de diseño](DESIGN_SYSTEM.md): referencia de colores, medidas, tipografía y responsive.
- [Maquetación estructural](docs/mockups/maquetacion.html): abrir en el navegador para ver las cajas semánticas e IDs sin datos.
- [Prototipo visual](docs/mockups/prototipo-visual.html): abrir en el navegador para probar las vistas y estados con datos de muestra, sin iniciar Angular.
- [Mockups móviles](docs/mockups/revision-movil.png) y [resumen HD](docs/mockups/resumen-hd.png): diez vistas de referencia por formato; [mockups HD individuales](docs/mockups/hd/).
- [Wireframe móvil y HD](docs/mockups/wireframe-movil-hd.png).
- [Fuentes locales y licencias](projects/demo-app/src/assets/fonts/README.md).
- [Validación de alcance de la prueba](docs/VALIDACION_PRUEBA.md): requisitos verificados, planificados y pendientes.

La vista móvil agrupa los datos relevantes sin ocultar la foto ni las acciones. More abre la ficha de detalle y los filtros permanecen visibles mientras se desplazan los registros. El prototipo está separado de Angular: la API, la librería y los contratos funcionales todavía se deben implementar.
