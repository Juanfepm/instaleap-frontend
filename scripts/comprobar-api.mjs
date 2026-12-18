import '@angular/compiler';
import { FetchBackend, HttpClient, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { inject, Injector, NgZone } from '@angular/core';
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { test } from 'node:test';
import { setTimeout as esperar } from 'node:timers/promises';
import { Subject } from 'rxjs';
import ts from 'typescript';

// Ejecutar el servicio TypeScript con Node sin instalar un runner adicional.
const archivo = new URL('../projects/demo-app/src/app/services/recursos.service.ts', import.meta.url);
const temporal = new URL('../.angular/comprobar-api/', import.meta.url);
const destino = new URL('recursos.service.mjs', temporal);
const codigo = await readFile(archivo, 'utf8');
const compilado = ts.transpileModule(codigo, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ES2022,
    experimentalDecorators: true,
  },
});

await mkdir(temporal, { recursive: true });
await writeFile(destino, compilado.outputText, 'utf8');
const { RecursosService } = await import(destino.href);

const info = { count: 42, pages: 3, next: 'next', prev: null };
const personaje = {
  id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', type: '', gender: 'Male',
  origin: { name: 'Earth (C-137)', url: '' }, location: { name: 'Citadel of Ricks', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg', episode: [],
  url: 'https://rickandmortyapi.com/api/character/1', created: '2017-11-04T18:48:46.250Z',
};
const ubicacion = {
  id: 1, name: 'Earth (C-137)', type: 'Planet', dimension: 'Dimension C-137',
  residents: [], url: 'https://rickandmortyapi.com/api/location/1', created: '2017-11-10',
};

function prepararPrueba() {
  const solicitudes = [];
  const http = new HttpClient({
    handle(peticion) {
      const respuesta = new Subject();
      solicitudes.push({ peticion, respuesta });
      return respuesta;
    },
  });
  const inyector = Injector.create({ providers: [RecursosService, { provide: HttpClient, useValue: http }] });
  const servicio = inyector.get(RecursosService);
  const ultima = () => solicitudes.at(-1);
  const responder = (registros) => {
    ultima().respuesta.next(new HttpResponse({ body: { info, results: registros } }));
    ultima().respuesta.complete();
  };
  const fallar = (status, error) => ultima().respuesta.error(new HttpErrorResponse({ status, error }));
  return { inyector, servicio, solicitudes, ultima, responder, fallar };
}

test('personajes por defecto, carga y respuesta tipada', (t) => {
  const { inyector, servicio, ultima, responder } = prepararPrueba();
  t.after(() => inyector.destroy());

  assert.equal(servicio.recurso(), 'character');
  assert.equal(servicio.filtroEstado(), null);
  assert.equal(servicio.sinResultados(), false);
  servicio.cargarRecursos();
  assert.equal(ultima().peticion.method, 'GET');
  assert.equal(ultima().peticion.urlWithParams, 'https://rickandmortyapi.com/api/character?page=1');
  assert.equal(servicio.cargando(), true);
  responder([personaje]);
  assert.equal(servicio.cargando(), false);
  assert.deepEqual(servicio.registros(), [personaje]);
  assert.deepEqual(servicio.paginacion(), info);
});

test('filtro en el servidor, paginación y limpieza al cambiar de recurso', (t) => {
  const { inyector, servicio, solicitudes, ultima, responder } = prepararPrueba();
  t.after(() => inyector.destroy());

  servicio.cambiarFiltroEstado('dead');
  assert.equal(ultima().peticion.params.get('status'), 'dead');
  responder([{ ...personaje, status: 'Dead' }]);
  servicio.cambiarPagina(2);
  assert.equal(ultima().peticion.params.get('page'), '2');
  assert.equal(ultima().peticion.params.get('status'), 'dead');
  responder([{ ...personaje, status: 'Dead' }]);
  servicio.cambiarFiltroEstado('alive');
  assert.equal(servicio.pagina(), 1);
  assert.equal(ultima().peticion.params.get('status'), 'alive');
  servicio.cambiarRecurso('location');
  assert.equal(servicio.filtroEstado(), null);
  assert.equal(servicio.permiteFiltroEstado(), false);
  assert.equal(ultima().peticion.urlWithParams, 'https://rickandmortyapi.com/api/location?page=1');
  responder([ubicacion]);
  const cantidad = solicitudes.length;
  servicio.cambiarFiltroEstado('unknown');
  servicio.cambiarPagina(4);
  assert.equal(solicitudes.length, cantidad);
  servicio.cambiarRecurso('episode');
  assert.equal(ultima().peticion.urlWithParams, 'https://rickandmortyapi.com/api/episode?page=1');
  servicio.cambiarRecurso('character');
  assert.equal(servicio.permiteFiltroEstado(), true);
  assert.equal(servicio.filtroEstado(), null);
});

test('diferencia vacío, error HTTP, error de conexión y reintento', (t) => {
  const { inyector, servicio, responder, fallar } = prepararPrueba();
  t.after(() => inyector.destroy());

  servicio.cargarRecursos();
  fallar(404, { error: 'There is nothing here' });
  assert.equal(servicio.sinResultados(), true);
  assert.equal(servicio.error(), null);
  assert.equal(servicio.paginacion().count, 0);
  servicio.cargarRecursos();
  assert.equal(servicio.sinResultados(), false);
  fallar(400, {});
  assert.equal(servicio.cargando(), false);
  assert.ok(servicio.error());
  assert.equal(servicio.sinResultados(), false);
  servicio.cargarRecursos();
  fallar(403, {});
  assert.ok(servicio.error());
  servicio.cargarRecursos();
  fallar(404, { error: 'Unexpected endpoint' });
  assert.ok(servicio.error());
  servicio.cargarRecursos();
  responder([]);
  assert.equal(servicio.error(), null);
  assert.equal(servicio.sinResultados(), true);
});

test('reintenta un fallo transitorio y cancela el reintento al cambiar de recurso', async (t) => {
  const { inyector, servicio, solicitudes, ultima, responder, fallar } = prepararPrueba();
  t.after(() => inyector.destroy());
  servicio.cargarRecursos();
  fallar(503, {});
  assert.equal(servicio.cargando(), true);
  await esperar(1600);
  assert.equal(solicitudes.length, 2);
  responder([personaje]);
  assert.equal(servicio.cargando(), false);
  assert.equal(servicio.error(), null);
  servicio.cargarRecursos();
  fallar(0, {});
  servicio.cambiarRecurso('location');
  responder([ubicacion]);
  const cantidad = solicitudes.length;
  await esperar(1600);
  assert.equal(solicitudes.length, cantidad);
  assert.equal(servicio.registros()[0], ubicacion);
});

test('cancela peticiones anteriores y las libera al destruir el servicio', () => {
  const { inyector, servicio, ultima, responder } = prepararPrueba();
  servicio.cargarRecursos();
  const anterior = ultima().respuesta;
  servicio.cambiarRecurso('location');
  assert.equal(anterior.observed, false);
  responder([ubicacion]);
  anterior.next(new HttpResponse({ body: { info, results: [personaje] } }));
  anterior.complete();
  assert.deepEqual(servicio.registros(), [ubicacion]);
  servicio.cargarRecursos();
  const enCurso = ultima().respuesta;
  inyector.destroy();
  assert.equal(enCurso.observed, false);
});

// Validación opcional con HttpClient y FetchBackend reales, sin datos simulados.
// El servicio es el mismo que se inicia en app.config.ts.
if (process.argv.includes('--real')) {
  test('API real: los tres recursos, los tres estados y la segunda página', async (t) => {
    const inyector = Injector.create({
      providers: [
        RecursosService,
        FetchBackend,
        { provide: NgZone, useValue: { run: (fn) => fn(), runOutsideAngular: (fn) => fn() } },
        { provide: HttpClient, useFactory: () => new HttpClient(inject(FetchBackend)) },
      ],
    });
    t.after(() => inyector.destroy());
    const servicio = inyector.get(RecursosService);

    async function comprobarRespuesta(etiqueta) {
      for (let intento = 0; servicio.cargando() && intento < 170; intento++) {
        await esperar(100);
      }
      assert.equal(servicio.cargando(), false, `Tiempo de espera: ${etiqueta}`);
      assert.equal(servicio.error(), null, `Falló la consulta: ${etiqueta}`);
      assert.ok(servicio.registros().length > 0 && servicio.registros().length <= 20);
      assert.ok(servicio.paginacion().count >= servicio.registros().length);
      const primero = servicio.registros()[0];
      assert.ok(typeof primero.id === 'number' && typeof primero.name === 'string');
      assert.ok(typeof primero.url === 'string' && typeof primero.created === 'string');
      t.diagnostic(`${etiqueta}: ${servicio.registros().length} registros, ${servicio.paginacion().count} en total; primero: ${primero.name}`);
      return primero;
    }

    servicio.cargarRecursos();
    const inicial = await comprobarRespuesta('Characters');
    assert.ok(inicial.image && Array.isArray(inicial.episode) && inicial.origin);
    for (const estado of ['alive', 'dead', 'unknown']) {
      servicio.cambiarFiltroEstado(estado);
      await comprobarRespuesta(`Characters / ${estado}`);
      assert.ok(servicio.registros().every((registro) => registro.status.toLowerCase() === estado));
    }
    servicio.cambiarPagina(2);
    await comprobarRespuesta('Characters / unknown / página 2');
    assert.equal(servicio.pagina(), 2);
    servicio.cambiarRecurso('location');
    const lugar = await comprobarRespuesta('Locations');
    assert.equal(servicio.filtroEstado(), null);
    assert.ok(typeof lugar.dimension === 'string' && Array.isArray(lugar.residents));
    servicio.cambiarRecurso('episode');
    const episodio = await comprobarRespuesta('Episodes');
    assert.ok(typeof episodio.air_date === 'string' && Array.isArray(episodio.characters));
  });
}
