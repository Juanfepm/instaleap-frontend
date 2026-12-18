import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, signal, viewChild, type TemplateRef } from '@angular/core';
import { ButtonComponent, CardComponent, SelectComponent, TableComponent, type SelectOption, type TableAction, type TableColumn } from 'ui-lib';
import { IMAGEN_PERSONAJE, prepararFila, type FilaVista } from './filas-tabla';
import { RecursosService } from './services/recursos.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, CardComponent, SelectComponent, TableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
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
  private readonly imagenesFallidas = signal<ReadonlySet<string>>(new Set());
  private readonly contenedorTabla = viewChild<ElementRef<HTMLDivElement>>('contenedorTabla');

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
  readonly filasTabla = computed(() => this.recursos.registros().map(prepararFila));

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
    const paginaAnterior = this.recursos.pagina();
    this.recursos.cambiarPagina(paginaAnterior + desplazamiento);

    if (this.recursos.pagina() !== paginaAnterior) {
      this.reiniciarVistaTabla();
      // Al salir del paginador, el foco regresa al listado recién consultado.
      this.contenedorTabla()?.nativeElement.focus({ preventScroll: true });
    }
  }

  /** Repite la consulta conservando el recurso, filtro y página. */
  reintentar(): void {
    this.recursos.cargarRecursos();
    this.reiniciarVistaTabla();
  }

  /** Recupera todos los personajes cuando el filtro no devuelve resultados. */
  restablecerFiltro(): void {
    this.recursos.cambiarFiltroEstado(null);
    this.reiniciarVistaTabla();
  }

  /** El evento conserva el registro original, para los próximos diálogos. */
  registrarAccion(evento: TableAction<FilaVista>): void {
    this.ultimaAccion.set(evento);
  }

  /** Fallback local para las fotos de personajes que no se pueden cargar. */
  imagenFila(fila: FilaVista): string {
    return this.imagenesFallidas().has(fila.imagen) ? IMAGEN_PERSONAJE : fila.imagen;
  }

  /** Recuerda la URL fallida sin modificar el registro original ni tocar el DOM. */
  registrarImagenFallida(fila: FilaVista): void {
    if (fila.tipoRecurso === 'character' && fila.imagen !== IMAGEN_PERSONAJE &&
        !this.imagenesFallidas().has(fila.imagen)) {
      this.imagenesFallidas.update(imagenes => new Set([...imagenes, fila.imagen]));
    }
  }

  private reiniciarVistaTabla(): void {
    this.ultimaAccion.set(null);
    // Solo se cambia la posición del scroll del contenedor; Angular renderiza los datos.
    this.contenedorTabla()?.nativeElement.scrollTo({ top: 0, left: 0 });
  }
}
