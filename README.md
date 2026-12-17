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

Esta es la base inicial; los cuatro componentes, sus contratos, la integración con la API y sus ejemplos de uso se documentarán conforme avance el desarrollo. Falta instalar las dependencias y comprobar la compilación real.
