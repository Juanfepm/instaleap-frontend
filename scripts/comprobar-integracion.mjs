import '@angular/compiler';
import { HttpClient, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { Injector, runInInjectionContext } from '@angular/core';
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { test } from 'node:test';
import { setTimeout as esperar } from 'node:timers/promises';
import { Subject } from 'rxjs';
import ts from 'typescript';

// Usa las clases reales de la demo con respuestas controladas de HttpClient.
const temporal = new URL('../.angular/comprobar-integracion/', import.meta.url);
const app = new URL('../projects/demo-app/src/app/', import.meta.url);
const biblioteca = new URL('../dist/ui-lib/fesm2022/ui-lib.mjs', import.meta.url);
await mkdir(temporal, { recursive: true });

async function compilar(ruta, nombre, reemplazos = []) {
  let codigo = await readFile(new URL(ruta, app), 'utf8');
  for (const [origen, destino] of reemplazos) {
    codigo = codigo.replace(origen, destino);
  }

  const archivo = new URL(nombre, temporal);
  const compilado = ts.transpileModule(codigo, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ES2022,
      experimentalDecorators: true,
    },
  });
  await writeFile(archivo, compilado.outputText, 'utf8');
  return import(archivo.href);
}

const { RecursosService } = await compilar('services/recursos.service.ts', 'recursos.service.mjs');
const { prepararFila, IMAGEN_PERSONAJE } = await compilar('filas-tabla.ts', 'filas-tabla.mjs');
const { AppComponent } = await compilar('app.component.ts', 'app.component.mjs', [
  ["from 'ui-lib'", "from '" + biblioteca.href + "'"],
  ["from './filas-tabla'", "from './filas-tabla.mjs'"],
  ["from './services/recursos.service'", "from './recursos.service.mjs'"],
]);

const personaje = {
  id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', type: '',
  gender: 'Male', origin: { name: 'Earth (C-137)', url: 'origin' },
  location: { name: 'Citadel of Ricks', url: 'location' }, image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: ['https://rickandmortyapi.com/api/episode/1','https://rickandmortyapi.com/api/episode/2'], url: 'character/1', created: '2017-11-04',
};
const ubicacion = {
  id: 1, name: 'Earth (C-137)', type: 'Planet', dimension: 'Dimension C-137',
  residents: ['character/1','character/2'], url: 'location/1', created: '2017-11-10',
};
const episodio = {
  id: 1, name: 'Pilot', episode: 'S01E01', air_date: 'December 2, 2013',
  characters: ['character/1'], url: 'episode/1', created: '2017-11-10',
};
const info = { count: 30, pages: 2, prev: null, next: 'next' };

function prepararPrueba(t) {
  const solicitudes = [];
  const http = new HttpClient({
    handle(peticion) {
      const respuesta = new Subject();
      solicitudes.push({ peticion, respuesta });
      return respuesta;
    },
  });
  const inyector = Injector.create({ providers: [RecursosService, { provide: HttpClient, useValue: http }, { provide: DOCUMENT, useValue: { activeElement: null } }] });
  t.after(() => inyector.destroy());
  const servicio = inyector.get(RecursosService);
  const vista = runInInjectionContext(inyector, () => new AppComponent());
  const ultima = () => solicitudes.at(-1);
  const responder = (registros) => {
    ultima().respuesta.next(new HttpResponse({ body: { info, results: registros } }));
    ultima().respuesta.complete();
  };
  const fallar = (status, error) => ultima().respuesta.error(new HttpErrorResponse({ status, error }));
  return { servicio, vista, ultima, responder, fallar };
}

test('adapta las tres colecciones y conserva el objeto completo', () => {
  const filas = [personaje, ubicacion, episodio].map(prepararFila);
  assert.deepEqual(filas.map(fila => fila.tipoRecurso), ['character', 'location', 'episode']);
  for (const [indice, registro] of [personaje, ubicacion, episodio].entries()) {
    assert.equal(filas[indice].registro, registro);
    assert.equal(filas[indice].nombre, registro.name);
  }
  assert.equal(filas[0].imagen, personaje.image);
  assert.equal(filas[0].origen, personaje.origin.name);
  assert.equal(prepararFila({ ...personaje, image: '' }).imagen, IMAGEN_PERSONAJE);
  assert.equal(filas[1].residentes, 2);
  assert.equal(filas[1].imagen, 'assets/images/dummy-ubicacion.png');
  assert.equal(filas[2].personajes, 1);
  assert.equal(filas[2].fecha, episodio.air_date);
  assert.equal(filas[2].detalles.find(d => d.etiqueta === 'Air date').valor, 'Dec 2, 2013');
  assert.equal(filas[2].imagen, 'assets/images/dummy-episodio.png');
});

test('la vista obtiene registros y delega navegación y filtros al servicio', (t) => {
  const { servicio, vista, ultima, responder } = prepararPrueba(t);
  assert.equal(vista.recursos, servicio);
  servicio.cargarRecursos();
  assert.equal(vista.recursos.cargando(), true);
  responder([personaje]);
  assert.equal(vista.tituloRecurso(), 'Characters');
  assert.equal(vista.filasTabla()[0].registro, personaje);
  vista.cambiarEstado({ label: 'Dead', value: 'dead' });
  assert.equal(ultima().peticion.params.get('status'), 'dead');
  responder([{ ...personaje, status: 'Dead' }]);
  assert.equal(vista.filasTabla()[0].estado, 'Dead');
  vista.cambiarPagina(1);
  assert.equal(ultima().peticion.params.get('page'), '2');
  assert.equal(ultima().peticion.params.get('status'), 'dead');
  responder([{ ...personaje, status: 'Dead' }]);
  vista.cambiarRecurso({ label: 'Locations', value: 'location' });
  assert.equal(ultima().peticion.urlWithParams, 'https://rickandmortyapi.com/api/location?page=1');
  assert.equal(vista.estadoSeleccionado(), '');
  assert.equal(servicio.permiteFiltroEstado(), false);
  responder([ubicacion]);
  assert.equal(vista.tituloRecurso(), 'Locations');
  assert.equal(vista.filasTabla()[0].residentes, 2);
  vista.registrarAccion({ action: 'view', row: vista.filasTabla()[0] });
  assert.deepEqual(vista.camposDetalle().find(campo => campo.etiqueta === 'Residents')?.valor, ubicacion.residents);
  vista.cerrarDialogo();
  vista.cambiarRecurso({ label: 'Episodes', value: 'episode' });
  responder([episodio]);
  assert.equal(vista.filasTabla()[0].episodio, 'S01E01');
  vista.registrarAccion({ action: 'view', row: vista.filasTabla()[0] });
  assert.deepEqual(vista.camposDetalle().find(campo => campo.etiqueta === 'Characters')?.valor, episodio.characters);
  vista.cerrarDialogo();
});

test('distingue el error del resultado vacío, reintenta y restablece filtro', (t) => {
  const { vista, servicio, ultima, responder, fallar } = prepararPrueba(t);
  vista.cambiarEstado({ label: 'Unknown', value: 'unknown' });
  fallar(404, { error: 'There is nothing here' });
  assert.equal(servicio.sinResultados(), true);
  assert.equal(vista.filasTabla().length, 0);
  assert.equal(servicio.error(), null);
  vista.restablecerFiltro();
  assert.equal(ultima().peticion.params.has('status'), false);
  fallar(400, {});
  assert.notEqual(servicio.error(), null);
  vista.reintentar();
  assert.equal(servicio.cargando(), true);
  responder([personaje]);
  assert.equal(servicio.error(), null);
  assert.equal(vista.filasTabla().length, 1);
});

test('View conserva todos los datos y Delete requiere confirmación local', (t) => {
  const { vista, servicio, responder } = prepararPrueba(t);
  servicio.cargarRecursos();
  responder([personaje]);
  const fila = vista.filasTabla()[0];
  const evento = { action: 'view', row: fila };
  vista.registrarAccion(evento);
  assert.equal(vista.dialogo()?.row.registro, personaje);
  assert.equal(vista.camposDetalle().find(campo => campo.etiqueta === 'Episodes')?.valor, '2');
  assert.equal(vista.camposDetalle().find(campo => campo.etiqueta === 'Origin')?.valor, personaje.origin.name);
  assert.equal(vista.imagenFila(fila), personaje.image);
  vista.registrarImagenFallida(fila);
  assert.equal(vista.imagenFila(fila), IMAGEN_PERSONAJE);
  assert.equal(personaje.image, fila.imagen);
  assert.equal(vista.filasTabla().length, 1);
  vista.cerrarDialogo();
  assert.equal(vista.filasTabla().length, 1);
  vista.registrarAccion({ action: 'delete', row: fila });
  assert.equal(vista.filasTabla().length, 1);
  vista.cerrarDialogo();
  assert.equal(vista.filasTabla().length, 1);
  vista.registrarAccion({ action: 'delete', row: fila });
  vista.confirmarEliminacion();
  assert.equal(vista.filasTabla().length, 0);
  assert.equal(servicio.registros().length, 1);
  assert.equal(vista.ultimaAccion()?.row.nombre, personaje.name);
});

test('expande episodios con una consulta agrupada, conserva eliminados y navega a los extremos', (t) => {
  const { vista, servicio, ultima, responder } = prepararPrueba(t);
  servicio.cargarRecursos();
  responder([personaje]);
  vista.registrarAccion({ action: 'view', row: vista.filasTabla()[0] });
  vista.alternarEpisodios();
  assert.equal(ultima().peticion.url, 'https://rickandmortyapi.com/api/episode/1,2');
  ultima().respuesta.next(new HttpResponse({ body: [episodio, { ...episodio, id: 2, name: 'Lawnmower Dog' }] }));
  ultima().respuesta.complete();
  assert.deepEqual(servicio.episodiosDetalle().map(dato => dato.name), ['Pilot', 'Lawnmower Dog']);
  vista.cerrarDialogo();
  vista.registrarAccion({ action: 'delete', row: vista.filasTabla()[0] });
  vista.confirmarEliminacion();
  vista.irPagina(2);
  assert.equal(servicio.pagina(), 2);
  responder([personaje]);
  assert.equal(vista.filasTabla().length, 0);
  vista.irPagina(1);
  responder([personaje]);
  assert.equal(vista.filasTabla().length, 0);
  vista.irPagina(3);
  assert.equal(servicio.pagina(), 1);
});

test('reintenta una imagen fallida sin volver a consultar la colección', async (t) => {
  const { vista, servicio, ultima, responder } = prepararPrueba(t);
  servicio.cargarRecursos();
  responder([personaje]);
  const fila = vista.filasTabla()[0];
  const consulta = ultima();
  vista.registrarImagenFallida(fila);
  assert.equal(vista.imagenFila(fila), IMAGEN_PERSONAJE);
  await esperar(1600);
  assert.ok(vista.imagenFila(fila).startsWith(personaje.image + '?retry='));
  assert.equal(ultima(), consulta);
  assert.equal(vista.filasTabla()[0].registro, personaje);
  vista.cambiarRecurso({ label: 'Locations', value: 'location' });
  responder([ubicacion]);
  assert.equal(vista.imagenFila(fila), personaje.image);
});
