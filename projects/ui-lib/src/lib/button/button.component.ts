import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-button',
  standalone: true,
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  /** Texto visible y nombre accesible del botón. */
  readonly label = input.required<string>();

  /** Variante visual de la acción. */
  readonly variant = input<ButtonVariant>('primary');

  /** Tamaño del botón. */
  readonly size = input<ButtonSize>('md');

  /** Impide realizar la acción cuando es true. */
  readonly disabled = input(false);

  /** Muestra el indicador de carga e impide nuevas acciones. */
  readonly loading = input(false);

  /** Notifica al componente padre cuando se pulsa el botón habilitado. */
  readonly clicked = output<void>();

  /** Determina si el botón debe estar bloqueado. */
  readonly bloqueado = computed(() => this.disabled() || this.loading());

  /** Emite el evento únicamente cuando se permite la acción. */
  alPulsar(): void {
    if (!this.bloqueado()) {
      this.clicked.emit();
    }
  }
}
