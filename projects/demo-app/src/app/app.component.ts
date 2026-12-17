import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ButtonComponent } from 'ui-lib';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  /** Cuenta los eventos de la prueba temporal de ui-button. */
  readonly clics = signal(0);

  /** Registra un evento clicked sin consultar ni modificar la API. */
  registrarClic(): void {
    this.clics.update(cantidad => cantidad + 1);
  }
}
