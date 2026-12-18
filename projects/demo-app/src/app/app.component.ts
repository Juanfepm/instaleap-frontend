import { ChangeDetectionStrategy, Component, computed, signal, viewChild, type TemplateRef } from '@angular/core';
import { ButtonComponent, CardComponent, SelectComponent, TableComponent, type SelectOption, type TableAction, type TableColumn } from 'ui-lib';
import type { TipoRecurso } from './models/recursos.model';
import { MUESTRAS_TABLA, type FilaVista } from './muestras-tabla';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, CardComponent, SelectComponent, TableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  /** Opciones estáticas para probar los selectores antes de integrar el servicio. */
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

  readonly recursoSeleccionado = signal<string | null>('character');
  readonly estadoSeleccionado = signal<string | null>('');
  readonly ultimaAccion = signal<TableAction<FilaVista> | null>(null);

  readonly tituloRecurso = computed(() =>
    this.opcionesRecurso.find(opcion => opcion.value === this.recursoSeleccionado())?.label ?? 'Resources',
  );

  readonly permiteFiltroEstado = computed(() => this.recursoSeleccionado() === 'character');

  /** Estados disponibles para probar la tabla sin depender de una petición. */
  readonly opcionesPrueba: SelectOption[] = [
    { label: 'Results', value: 'ready' },
    { label: 'Loading', value: 'loading' },
    { label: 'Empty', value: 'empty' },
    { label: 'Error', value: 'error' },
  ];

  readonly estadoPrueba = signal<string | null>('ready');
  readonly cargandoTabla = computed(() => this.estadoPrueba() === 'loading');
  readonly errorTabla = computed(() => this.estadoPrueba() === 'error' ? 'Unable to load results.' : null);

  readonly tipoRecurso = computed<TipoRecurso>(() => {
    const recurso = this.recursoSeleccionado();
    return recurso === 'location' || recurso === 'episode' ? recurso : 'character';
  });

  // Estas referencias apuntan a las plantillas ng-template de app.component.html.
  readonly celdaNombre = viewChild<TemplateRef<{ $implicit: FilaVista }>>('celdaNombre');
  readonly celdaDetalles = viewChild<TemplateRef<{ $implicit: FilaVista }>>('celdaDetalles');
  readonly celdaEstado = viewChild<TemplateRef<{ $implicit: FilaVista }>>('celdaEstado');

  /** La demo decide qué columnas requiere cada recurso y qué muestra en móvil. */
  readonly columnasTabla = computed<TableColumn<FilaVista>[]>(() => {
    const columnasBase: TableColumn<FilaVista>[] = [
      { key: 'nombre', header: 'Name', template: this.celdaNombre() },
      { key: 'detalles', header: 'Details', visibility: 'mobile', template: this.celdaDetalles() },
    ];

    switch (this.tipoRecurso()) {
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

  /** Filas estáticas, incluyendo la posibilidad de probar un filtro local. */
  readonly filasTabla = computed(() => {
    if (this.estadoPrueba() === 'empty') return [];
    const filas = MUESTRAS_TABLA[this.tipoRecurso()];
    const estado = this.estadoSeleccionado();

    return this.permiteFiltroEstado() && estado
      ? filas.filter(fila => fila.estado?.toLowerCase() === estado)
      : filas;
  });

  /** Reinicia el filtro de estado cuando el usuario cambia de recurso. */
  cambiarRecurso(): void {
    this.estadoSeleccionado.set('');
    this.ultimaAccion.set(null);
  }

  /** Demuestra que el evento entrega la fila completa sin eliminarla. */
  registrarAccion(evento: TableAction<FilaVista>): void {
    this.ultimaAccion.set(evento);
  }

  /** Vuelve a los registros de muestra sin alterar las selecciones principales. */
  reiniciarPrueba(): void {
    this.estadoPrueba.set('ready');
    this.ultimaAccion.set(null);
  }
}
