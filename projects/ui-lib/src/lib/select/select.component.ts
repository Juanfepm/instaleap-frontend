import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';

/** Opción pública que recibe y emite ui-select. */
export interface SelectOption {
  /** Texto presentado en el selector. */
  label: string;
  /** Identificador estable enviado al consumidor al elegirla. */
  value: string;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  templateUrl: './select.component.html',
  styleUrl: './select.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectComponent {
  /** Opciones disponibles; cada valor debe ser único. */
  readonly options = input<SelectOption[]>([]);

  /** Etiqueta visible y nombre accesible del selector. */
  readonly label = input.required<string>();

  /** Texto que se muestra cuando no hay una opción seleccionada. */
  readonly placeholder = input('Select an option');

  /** Bloquea el selector mientras se cargan sus opciones. */
  readonly loading = input(false);

  /** Impide cambiar la selección cuando es true. */
  readonly disabled = input(false);

  /** Valor seleccionado, vinculable en ambas direcciones. */
  readonly value = model<string | null>(null);

  /** Emite la opción completa cuando el usuario cambia la selección. */
  readonly selectionChange = output<SelectOption>();

  /** Determina si se permite interactuar con el control. */
  readonly bloqueado = computed(() => this.disabled() || this.loading());

  /** Indica si el valor actual corresponde a alguna opción disponible. */
  readonly tieneSeleccion = computed(() =>
    this.options().some(opcion => opcion.value === this.value()),
  );

  /** Actualiza el modelo y notifica la opción elegida desde el select nativo. */
  seleccionar(indice: number): void {
    if (this.bloqueado() || indice < 1) {
      return;
    }

    // El índice cero corresponde al placeholder, no a una opción real.
    const opcion = this.options()[indice - 1];

    if (opcion && opcion.value !== this.value()) {
      this.value.set(opcion.value);
      this.selectionChange.emit(opcion);
    }
  }
}
