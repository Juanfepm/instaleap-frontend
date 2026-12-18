import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output, type TemplateRef } from '@angular/core';

/** Configuración de una columna; el contenido personalizado es opcional. */
export interface TableColumn<T extends object = Record<string, unknown>> {
  key: keyof T & string;
  header: string;
  visibility?: 'mobile' | 'desktop';
  template?: TemplateRef<{ $implicit: T }>;
}

/** Acción solicitada por el usuario sobre una fila, sin modificarla. */
export interface TableAction<T> {
  action: 'view' | 'delete';
  row: T;
}

@Component({
  selector: 'ui-table',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './table.component.html',
  styleUrl: './table.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent<T extends object> {
  /** Columnas visibles, encabezados y plantillas de celda en caso necesario. */
  readonly columns = input<TableColumn<T>[]>([]);

  /** Registros que serán representados como filas. */
  readonly rows = input<T[]>([]);

  /** Muestra filas skeleton en lugar de los registros. */
  readonly loading = input(false);

  /** Mensaje para una colección sin registros. */
  readonly emptyMessage = input('No results found.');

  /** Mensaje de error; null indica que no existe un error. */
  readonly errorMessage = input<string | null>(null);

  /** Emite la acción y la fila completa; el consumidor decide qué hacer. */
  readonly actionTriggered = output<TableAction<T>>();

  readonly filasCarga = [0, 1, 2, 3, 4];

  /** Prioriza carga, después error, ausencia de resultados y datos. */
  readonly estadoTabla = computed(() => {
    if (this.loading()) return 'loading';
    if (this.errorMessage() !== null) return 'error';
    if (this.rows().length === 0) return 'empty';
    return 'ready';
  });

  /** Lee el valor por key cuando una columna no tiene plantilla especial. */
  mostrarCelda(fila: T, columna: TableColumn<T>): string {
    const valor = fila[columna.key];
    return valor === null || valor === undefined || valor === '' ? '—' : String(valor);
  }

  /** Notifica una acción sobre una fila disponible durante el estado normal. */
  ejecutarAccion(accion: TableAction<T>['action'], fila: T): void {
    if (this.estadoTabla() === 'ready' && this.rows().includes(fila)) {
      this.actionTriggered.emit({ action: accion, row: fila });
    }
  }
}
