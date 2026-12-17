/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './projects/ui-lib/src/**/*.{html,ts}',
    './projects/demo-app/src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      // Las variables CSS son la única fuente de valores del tema.
      colors: {
        espacio: 'var(--color-espacio)',
        superficie: 'var(--color-superficie)',
        portal: 'var(--color-portal)',
        'portal-oscuro': 'var(--color-portal-oscuro)',
        turquesa: 'var(--color-turquesa)',
        hielo: 'var(--color-hielo)',
        morty: 'var(--color-morty)',
        salmon: 'var(--color-salmon)',
        coral: 'var(--color-coral)',
        naranja: 'var(--color-naranja)',
        lavanda: 'var(--color-lavanda)',
        blanco: 'var(--color-blanco)',
        gris: 'var(--color-gris)',
        fondo: 'var(--color-fondo)',
        panel: 'var(--color-panel)',
        texto: 'var(--color-texto)',
        'texto-secundario': 'var(--color-texto-secundario)',
        primario: 'var(--color-primario)',
        secundario: 'var(--color-secundario)',
        peligro: 'var(--color-peligro)',
        alive: 'var(--color-alive)',
        dead: 'var(--color-dead)',
        unknown: 'var(--color-unknown)',
        borde: 'var(--color-borde)',
        skeleton: 'var(--color-skeleton)',
        overlay: 'var(--color-overlay)',
      },
      fontFamily: {
        texto: ['var(--fuente-texto)'],
        titulo: ['var(--fuente-titulo)'],
      },
      borderRadius: {
        miniatura: 'var(--radio-sm)',
        control: 'var(--radio-md)',
        tarjeta: 'var(--radio-lg)',
        indicador: 'var(--radio-pill)',
      },
      minHeight: {
        control: 'var(--alto-control)',
      },
      maxWidth: {
        contenido: 'var(--ancho-contenido)',
        dialogo: 'var(--ancho-dialogo)',
        confirmacion: 'var(--ancho-confirmacion)',
      },
    },
  },
  plugins: [],
};
