import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ButtonComponent, CardComponent, SelectComponent, type SelectOption } from 'ui-lib';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, CardComponent, SelectComponent],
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
  readonly ultimaSeleccion = signal<SelectOption | null>(null);

  readonly tituloRecurso = computed(() =>
    this.opcionesRecurso.find(opcion => opcion.value === this.recursoSeleccionado())?.label ?? 'Resources',
  );

  readonly permiteFiltroEstado = computed(() => this.recursoSeleccionado() === 'character');

  /** Cuenta los eventos de la prueba temporal de ui-button. */
  readonly clics = signal(0);

  /** Guarda el último encabezado pulsado en la muestra temporal de ui-card. */
  readonly encabezadoPulsado = signal<string | null>(null);

  /** Registra un evento clicked sin consultar ni modificar la API. */
  registrarClic(): void {
    this.clics.update(cantidad => cantidad + 1);
  }

  /** Identifica el encabezado que emitió headerClicked. */
  registrarEncabezado(titulo: string): void {
    this.encabezadoPulsado.set(titulo);
  }

  /** Reinicia el filtro de estado cuando el usuario cambia de recurso. */
  cambiarRecurso(opcion: SelectOption): void {
    this.estadoSeleccionado.set('');
    this.registrarSeleccion(opcion);
  }

  /** Registra el objeto emitido por selectionChange para la prueba temporal. */
  registrarSeleccion(opcion: SelectOption): void {
    this.ultimaSeleccion.set(opcion);
  }
}
