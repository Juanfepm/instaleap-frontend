import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ButtonComponent, CardComponent } from 'ui-lib';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent, CardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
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
}
