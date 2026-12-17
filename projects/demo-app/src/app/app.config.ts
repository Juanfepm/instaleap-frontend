import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { RecursosService } from './services/recursos.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    // Solicitar los personajes al arrancar sin bloquear el renderizado de Angular.
    provideAppInitializer(() => inject(RecursosService).cargarRecursos()),
  ],
};
