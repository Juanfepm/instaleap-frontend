import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild, type TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ButtonComponent, CardComponent, SelectComponent, TableComponent, type SelectOption, type TableAction, type TableColumn } from 'ui-lib';
import { IMAGEN_PERSONAJE, prepararFila, type FilaVista } from './filas-tabla';
import { RecursosService } from './services/recursos.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, CardComponent, SelectComponent, TableComponent, NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly documento = inject(DOCUMENT);
  // Angular entrega la instancia del servicio que ya inició app.config.ts.
  readonly recursos = inject(RecursosService);

  /** Opciones disponibles en los filtros. */
  readonly opcionesRecurso: SelectOption[] = [
    { label: 'Characters', value: 'character' },
    { label: 'Locations', value: 'location' },
    { label: 'Episodes', value: 'episode' },
  ];

  readonly opcionesEstado: SelectOption[] = [
    { label: 'All statuses', value: '' },
    { label: 'Alive', value: 'alive' },
    { label: 'Dead', value: 'dead' },
    { label: 'Unknown', value: 'unknown' },
  ];

  readonly ultimaAccion = signal<TableAction<FilaVista> | null>(null);
  readonly dialogo = signal<TableAction<FilaVista> | null>(null);
  readonly mostrarEpisodios = signal(false);
  readonly eliminados = signal<ReadonlySet<string>>(new Set());
  private focoAnterior: HTMLElement | null = null;
  private readonly imagenesFallidas = signal<ReadonlyMap<string, { intentos: number; fallida: boolean; revision: number }>>(new Map());
  private readonly reintentosImagen = new Map<string, ReturnType<typeof setTimeout>>();
  private readonly contenedorTabla = viewChild<ElementRef<HTMLDivElement>>('contenedorTabla');
  private readonly panelDialogo = viewChild<ElementRef<HTMLElement>>('panelDialogo');

  constructor() {
    inject(DestroyRef).onDestroy(() => this.limpiarReintentosImagen());
  }

  readonly tituloRecurso = computed(() =>
    this.opcionesRecurso.find(opcion => opcion.value === this.recursos.recurso())?.label ?? 'Resources',
  );

  /** El selector representa null (sin filtro) con la opción All statuses. */
  readonly estadoSeleccionado = computed(() => this.recursos.filtroEstado() ?? '');

  // Estas referencias apuntan a las plantillas ng-template de app.component.html.
  readonly celdaNombre = viewChild<TemplateRef<{ $implicit: FilaVista }>>('celdaNombre');
  readonly celdaDetalles = viewChild<TemplateRef<{ $implicit: FilaVista }>>('celdaDetalles');
  readonly celdaEstado = viewChild<TemplateRef<{ $implicit: FilaVista }>>('celdaEstado');

  /** La demo decide qué columnas requiere cada recurso en móvil y escritorio. */
  readonly columnasTabla = computed<TableColumn<FilaVista>[]>(() => {
    const columnasBase: TableColumn<FilaVista>[] = [
      { key: 'nombre', header: 'Name', template: this.celdaNombre() },
      { key: 'detalles', header: 'Details', visibility: 'mobile', template: this.celdaDetalles() },
    ];

    switch (this.recursos.recurso()) {
      case 'character':
        return [...columnasBase,
          { key: 'estado', header: 'Status', visibility: 'desktop', template: this.celdaEstado() },
          { key: 'especie', header: 'Species', visibility: 'desktop' },
          { key: 'genero', header: 'Gender', visibility: 'desktop' },
          { key: 'origen', header: 'Origin', visibility: 'desktop' },
        ];
      case 'location':
        return [...columnasBase,
          { key: 'tipo', header: 'Type', visibility: 'desktop' },
          { key: 'dimension', header: 'Dimension', visibility: 'desktop' },
          { key: 'residentes', header: 'Residents', visibility: 'desktop' },
        ];
      case 'episode':
        return [...columnasBase,
          { key: 'episodio', header: 'Episode', visibility: 'desktop' },
          { key: 'fecha', header: 'Air date', visibility: 'desktop' },
          { key: 'personajes', header: 'Characters', visibility: 'desktop' },
        ];
    }
  });

  /** Transforma los registros actuales en las filas que necesita la tabla. */
  readonly filasTabla = computed(() => this.recursos.registros().map(prepararFila)
    .filter(fila => !this.eliminados().has(`${fila.tipoRecurso}:${fila.id}`)));

  /** Referencias originales disponibles sin saturar la ficha principal. */
  readonly personajeDetalle = computed(() => {
    const registro = this.dialogo()?.row.registro;
    return registro && 'image' in registro ? registro : null;
  });

  /** Campos originales del registro, con relaciones conservadas como listas. */
  readonly camposDetalle = computed(() => {
    const fila = this.dialogo()?.row;
    if (!fila) return [];
    const registro = fila.registro;
    const campos: { etiqueta: string; valor: string | string[] }[] = [
      { etiqueta: 'ID', valor: String(registro.id) },
      { etiqueta: 'Name', valor: registro.name },
    ];
    if ('image' in registro) {
      campos.push(
        { etiqueta: 'Status', valor: registro.status },
        { etiqueta: 'Species', valor: registro.species },
        { etiqueta: 'Type', valor: registro.type || '—' },
        { etiqueta: 'Gender', valor: registro.gender },
        { etiqueta: 'Origin', valor: registro.origin.name },
        { etiqueta: 'Location', valor: registro.location.name },
        { etiqueta: 'Image', valor: registro.image },
        { etiqueta: 'Episodes', valor: String(registro.episode.length) },
      );
    } else if ('residents' in registro) {
      campos.push(
        { etiqueta: 'Type', valor: registro.type },
        { etiqueta: 'Dimension', valor: registro.dimension },
        { etiqueta: 'Residents', valor: registro.residents },
      );
    } else {
      campos.push(
        { etiqueta: 'Air date', valor: registro.air_date },
        { etiqueta: 'Episode', valor: registro.episode },
        { etiqueta: 'Characters', valor: registro.characters },
      );
    }
    campos.push({ etiqueta: 'URL', valor: registro.url }, { etiqueta: 'Created', valor: registro.created });
    return campos;
  });

  /** Ayuda a Angular a distinguir las listas de relaciones de los textos. */
  esLista(valor: string | string[]): valor is string[] {
    return Array.isArray(valor);
  }

  /** Valida la opción del selector antes de cambiar de recurso. */
  cambiarRecurso(opcion: SelectOption): void {
    const recurso = opcion.value;

    if (recurso === 'character' || recurso === 'location' || recurso === 'episode') {
      this.recursos.cambiarRecurso(recurso);
      this.reiniciarVistaTabla();
    }
  }

  /** Actualiza el filtro del servicio; la cadena vacía equivale a todos. */
  cambiarEstado(opcion: SelectOption): void {
    const estado = opcion.value;

    if (estado === '' || estado === 'alive' || estado === 'dead' || estado === 'unknown') {
      this.recursos.cambiarFiltroEstado(estado === '' ? null : estado);
      this.reiniciarVistaTabla();
    }
  }

  /** Solicita una página relativa a la actual. */
  cambiarPagina(desplazamiento: number): void {
    this.irPagina(this.recursos.pagina() + desplazamiento);
  }

  /** Navega a una página absoluta; el servicio valida los límites. */
  irPagina(pagina: number): void {
    const paginaAnterior = this.recursos.pagina();
    this.recursos.cambiarPagina(pagina);

    if (this.recursos.pagina() !== paginaAnterior) {
      this.reiniciarVistaTabla();
      // Al salir del paginador, el foco regresa al listado recién consultado.
      this.contenedorTabla()?.nativeElement.focus({ preventScroll: true });
    }
  }

  /** Repite la consulta conservando el recurso, filtro y página. */
  reintentar(): void {
    this.recursos.cargarRecursos(true);
    this.reiniciarVistaTabla();
  }

  /** Recupera todos los personajes cuando el filtro no devuelve resultados. */
  restablecerFiltro(): void {
    this.recursos.cambiarFiltroEstado(null);
    this.reiniciarVistaTabla();
  }

  /** Abre la ficha o la confirmación con el registro completo. */
  registrarAccion(evento: TableAction<FilaVista>): void {
    this.focoAnterior = this.documento.activeElement as HTMLElement | null;
    this.dialogo.set(evento);
    this.mostrarEpisodios.set(false);
    this.recursos.cancelarEpisodios();
    // La plantilla @if se crea en el siguiente ciclo de Angular.
    setTimeout(() => this.panelDialogo()?.nativeElement.focus(), 0);
  }

  /** Cierra sin cambiar los datos y devuelve el foco al botón que abrió el diálogo. */
  cerrarDialogo(): void {
    this.dialogo.set(null);
    this.mostrarEpisodios.set(false);
    this.recursos.cancelarEpisodios();
    const destino = this.focoAnterior;
    setTimeout(() => {
      if (destino?.isConnected) destino.focus();
      else this.contenedorTabla()?.nativeElement.focus();
    }, 0);
  }

  /** Expande el total de episodios y obtiene sus nombres al solicitarlo. */
  alternarEpisodios(): void {
    this.mostrarEpisodios.update(visible => !visible);
    if (this.mostrarEpisodios()) this.reintentarEpisodios();
    else this.recursos.cancelarEpisodios();
  }

  /** Reintenta cargar los nombres del personaje abierto. */
  reintentarEpisodios(): void {
    const personaje = this.personajeDetalle();
    if (personaje) this.recursos.cargarEpisodios(personaje.episode);
  }

  /** La API es de solo lectura: la eliminación se limita a esta sesión de la demo. */
  confirmarEliminacion(): void {
    const evento = this.dialogo();
    if (!evento || evento.action !== 'delete') return;
    const fila = evento.row;
    this.eliminados.update(actual => new Set([...actual, `${fila.tipoRecurso}:${fila.id}`]));
    this.ultimaAccion.set(evento);
    this.focoAnterior = null;
    this.cerrarDialogo();
  }

  /** Mantiene el foco dentro del diálogo y permite cerrarlo con Escape. */
  teclaDialogo(evento: KeyboardEvent): void {
    if (evento.key === 'Escape') {
      evento.preventDefault();
      this.cerrarDialogo();
    }
    if (evento.key !== 'Tab') return;
    const controles = [...(this.panelDialogo()?.nativeElement.querySelectorAll<HTMLElement>('button, a[href], summary, [tabindex="0"]') ?? [])]
      .filter(control => !control.hasAttribute('disabled'));
    if (!controles.length) return;
    const primero = controles[0];
    const ultimo = controles[controles.length - 1];
    if (evento.shiftKey && (this.documento.activeElement === primero || this.documento.activeElement === this.panelDialogo()?.nativeElement)) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && this.documento.activeElement === ultimo) {
      evento.preventDefault();
      primero.focus();
    }
  }

  /** Fallback local para las fotos de personajes que no se pueden cargar. */
  imagenFila(fila: FilaVista): string {
    const estado = this.imagenesFallidas().get(fila.imagen);
    if (estado?.fallida) return IMAGEN_PERSONAJE;
    return estado?.revision ? `${fila.imagen}${fila.imagen.includes('?') ? '&' : '?'}retry=${estado.revision}` : fila.imagen;
  }

  /** Recuerda la URL fallida sin modificar el registro original ni tocar el DOM. */
  registrarImagenFallida(fila: FilaVista): void {
    if (fila.tipoRecurso !== 'character' || fila.imagen === IMAGEN_PERSONAJE) return;
    const url = fila.imagen;
    const anterior = this.imagenesFallidas().get(url) ?? { intentos: 0, fallida: false, revision: 0 };
    if (anterior.fallida) return;
    this.imagenesFallidas.update(imagenes => new Map(imagenes).set(url, { ...anterior, fallida: true }));
    if (anterior.intentos >= 2) return;
    const temporizador = setTimeout(() => {
      this.reintentosImagen.delete(url);
      // Solo se recarga la foto fallida, sin consultar otra vez toda la colección.
      this.imagenesFallidas.update(imagenes => new Map(imagenes).set(url, {
        intentos: anterior.intentos + 1, fallida: false, revision: Date.now(),
      }));
    }, 1500);
    this.reintentosImagen.set(url, temporizador);
  }

  private limpiarReintentosImagen(): void {
    this.reintentosImagen.forEach(temporizador => clearTimeout(temporizador));
    this.reintentosImagen.clear();
    this.imagenesFallidas.set(new Map());
  }

  private reiniciarVistaTabla(): void {
    this.ultimaAccion.set(null);
    this.dialogo.set(null);
    this.mostrarEpisodios.set(false);
    this.recursos.cancelarEpisodios();
    this.limpiarReintentosImagen();
    // Solo se cambia la posición del scroll del contenedor; Angular renderiza los datos.
    this.contenedorTabla()?.nativeElement.scrollTo({ top: 0, left: 0 });
  }
}
