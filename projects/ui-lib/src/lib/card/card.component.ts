import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export type CardElevation = 'flat' | 'raised' | 'outlined';

@Component({
  selector: 'ui-card',
  standalone: true,
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  /** Título visible de la tarjeta. */
  readonly title = input.required<string>();

  /** Subtítulo opcional; null indica que no se muestra. */
  readonly subtitle = input<string | null>(null);

  /** Define si la tarjeta tiene sombra, borde destacado o ninguno. */
  readonly elevation = input<CardElevation>('flat');

  /** Notifica al componente padre cuando se pulsa el encabezado. */
  readonly headerClicked = output<void>();

  /** Emite el evento del encabezado sin decidir qué acción realiza. */
  alPulsarEncabezado(): void {
    this.headerClicked.emit();
  }
}
