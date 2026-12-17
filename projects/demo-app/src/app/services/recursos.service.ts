import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';
import type {
  FiltroEstado,
  InfoPaginacion,
  RegistroApi,
  RespuestaApi,
  TipoRecurso,
} from '../models/recursos.model';

const URL_API = 'https://rickandmortyapi.com/api';

/** Consulta la API y centraliza el estado de los recursos de la demo. */
@Injectable({ providedIn: 'root' })
export class RecursosService {
  private readonly http = inject(HttpClient);
  private readonly destruccion = inject(DestroyRef);
  private solicitud: Subscription | null = null;

  private readonly recursoInterno = signal<TipoRecurso>('character');
  private readonly filtroInterno = signal<FiltroEstado | null>(null);
  private readonly paginaInterna = signal(1);
  private readonly registrosInternos = signal<RegistroApi[]>([]);
  private readonly paginacionInterna = signal<InfoPaginacion | null>(null);
  private readonly cargandoInterno = signal(false);
  private readonly errorInterno = signal<string | null>(null);

  /** Recurso seleccionado actualmente. */
  readonly recurso = this.recursoInterno.asReadonly();

  /** Filtro activo; null representa todos los estados. */
  readonly filtroEstado = this.filtroInterno.asReadonly();

  /** Página seleccionada dentro de la colección actual. */
  readonly pagina = this.paginaInterna.asReadonly();

  /** Registros completos de la página recibida. */
  readonly registros = this.registrosInternos.asReadonly();

  /** Metadatos de la respuesta, o null mientras no esté disponible. */
  readonly paginacion = this.paginacionInterna.asReadonly();

  /** Indica que hay una petición en curso. */
  readonly cargando = this.cargandoInterno.asReadonly();

  /** Mensaje de error para la interfaz, o null si no hubo fallo. */
  readonly error = this.errorInterno.asReadonly();

  /** Solo los personajes admiten el filtro de estado. */
  readonly permiteFiltroEstado = computed(() => this.recurso() === 'character');

  /** Indica que la consulta terminó correctamente sin registros. */
  readonly sinResultados = computed(() =>
    !this.cargando() && this.error() === null &&
    this.paginacion() !== null && this.registros().length === 0,
  );

  /** Selecciona otra colección, restablece filtro y página y consulta la API. */
  cambiarRecurso(recurso: TipoRecurso): void {
    if (recurso === this.recurso()) {
      return;
    }

    this.recursoInterno.set(recurso);
    this.filtroInterno.set(null);
    this.paginaInterna.set(1);
    this.cargarRecursos();
  }

  /** Aplica un estado a los personajes; null elimina el filtro. */
  cambiarFiltroEstado(filtro: FiltroEstado | null): void {
    if (!this.permiteFiltroEstado() || filtro === this.filtroEstado()) {
      return;
    }

    this.filtroInterno.set(filtro);
    this.paginaInterna.set(1);
    this.cargarRecursos();
  }

  /** Consulta otra página válida de la colección y conserva el filtro. */
  cambiarPagina(pagina: number): void {
    const paginas = this.paginacion()?.pages ?? 0;

    if (!Number.isInteger(pagina) || pagina < 1 || pagina > paginas || pagina === this.pagina()) {
      return;
    }

    this.paginaInterna.set(pagina);
    this.cargarRecursos();
  }

  /** Solicita el recurso, filtro y página actuales; también permite reintentar. */
  cargarRecursos(): void {
    // Cancelar la petición anterior evita que una respuesta antigua cambie la lista.
    this.solicitud?.unsubscribe();
    this.cargandoInterno.set(true);
    this.errorInterno.set(null);
    this.registrosInternos.set([]);
    this.paginacionInterna.set(null);

    let parametros = new HttpParams().set('page', this.pagina());
    const filtro = this.filtroEstado();

    if (this.permiteFiltroEstado() && filtro !== null) {
      parametros = parametros.set('status', filtro);
    }

    this.solicitud = this.http.get<RespuestaApi<RegistroApi>>(
      `${URL_API}/${this.recurso()}`,
      { params: parametros, timeout: 15000 },
    ).pipe(
      takeUntilDestroyed(this.destruccion),
    ).subscribe({
      next: (respuesta) => {
        this.registrosInternos.set(respuesta.results);
        this.paginacionInterna.set(respuesta.info);
        this.cargandoInterno.set(false);
      },
      error: (error: unknown) => {
        this.procesarError(error);
        this.cargandoInterno.set(false);
      },
    });
  }

  private procesarError(error: unknown): void {
    if (error instanceof HttpErrorResponse && error.status === 404) {
      const respuesta: unknown = error.error;

      // La API usa este 404 para una colección sin coincidencias.
      if (typeof respuesta === 'object' && respuesta !== null &&
          'error' in respuesta && respuesta.error === 'There is nothing here') {
        this.paginacionInterna.set({ count: 0, pages: 0, next: null, prev: null });
        return;
      }
    }

    this.errorInterno.set('Check your connection and try again.');
  }
}
