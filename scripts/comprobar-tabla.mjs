import '@angular/compiler';
import { Injector, reflectComponentType, runInInjectionContext, signal } from '@angular/core';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { TableComponent } from '../dist/ui-lib/fesm2022/ui-lib.mjs';

function prepararTabla(t) {
  const inyector = Injector.create({ providers: [] });
  t.after(() => inyector.destroy());
  return runInInjectionContext(inyector, () => new TableComponent());
}

test('contrato público, estado vacío y valores iniciales', (t) => {
  const tabla = prepararTabla(t);
  const contrato = reflectComponentType(TableComponent);

  assert.equal(contrato.selector, 'ui-table');
  assert.equal(contrato.isStandalone, true);
  assert.deepEqual(contrato.inputs.map(entrada => entrada.templateName).sort(),
    ['columns', 'emptyMessage', 'errorMessage', 'loading', 'rows']);
  assert.deepEqual(contrato.outputs.map(salida => salida.templateName), ['actionTriggered']);
  assert.deepEqual(tabla.columns(), []);
  assert.deepEqual(tabla.rows(), []);
  assert.equal(tabla.estadoTabla(), 'empty');
  assert.equal(tabla.filasCarga.length, 5);
});

test('la tabla lee las claves de registros diferentes sin depender de un recurso', (t) => {
  const tabla = prepararTabla(t);
  const fila = { nombre: 'Example', cantidad: 0, activo: false, notas: null, vacio: '' };

  assert.equal(tabla.mostrarCelda(fila, { key: 'nombre', header: 'Name' }), 'Example');
  assert.equal(tabla.mostrarCelda(fila, { key: 'cantidad', header: 'Quantity' }), '0');
  assert.equal(tabla.mostrarCelda(fila, { key: 'activo', header: 'Active' }), 'false');
  assert.equal(tabla.mostrarCelda(fila, { key: 'notas', header: 'Notes' }), '—');
  assert.equal(tabla.mostrarCelda(fila, { key: 'vacio', header: 'Empty' }), '—');
  assert.equal(tabla.mostrarCelda({ ciudad: 'Cali' }, { key: 'ciudad', header: 'City' }), 'Cali');
});

test('prioridad de carga, error, vacío y resultados', (t) => {
  const tabla = prepararTabla(t);
  // Dobles para representar entradas que en el navegador asigna Angular.
  const filas = signal([{ nombre: 'Sample' }]);
  const cargando = signal(false);
  const error = signal(null);
  tabla.rows = filas;
  tabla.loading = cargando;
  tabla.errorMessage = error;

  assert.equal(tabla.estadoTabla(), 'ready');
  error.set('Connection error');
  assert.equal(tabla.estadoTabla(), 'error');
  cargando.set(true);
  assert.equal(tabla.estadoTabla(), 'loading');
  cargando.set(false);
  error.set(null);
  filas.set([]);
  assert.equal(tabla.estadoTabla(), 'empty');
});

test('View y Delete emiten la fila original sin modificarla y se bloquean sin datos', (t) => {
  const tabla = prepararTabla(t);
  const fila = { id: 1, nombre: 'Sample' };
  const filas = signal([fila]);
  const cargando = signal(false);
  const error = signal(null);
  tabla.rows = filas;
  tabla.loading = cargando;
  tabla.errorMessage = error;
  const eventos = [];
  tabla.actionTriggered.subscribe(evento => eventos.push(evento));

  tabla.ejecutarAccion('view', fila);
  tabla.ejecutarAccion('delete', fila);
  assert.deepEqual(eventos, [{ action: 'view', row: fila }, { action: 'delete', row: fila }]);
  assert.equal(eventos[1].row, fila);
  assert.deepEqual(filas(), [fila]);

  cargando.set(true);
  tabla.ejecutarAccion('view', fila);
  cargando.set(false);
  error.set('Error');
  tabla.ejecutarAccion('delete', fila);
  error.set(null);
  filas.set([]);
  tabla.ejecutarAccion('delete', fila);
  assert.equal(eventos.length, 2);
});
