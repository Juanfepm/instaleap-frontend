import '@angular/compiler';
import { Injector, reflectComponentType, runInInjectionContext, signal } from '@angular/core';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SelectComponent } from '../dist/ui-lib/fesm2022/ui-lib.mjs';

const opciones = [
  { label: 'All statuses', value: '' },
  { label: 'Alive', value: 'alive' },
  { label: 'Dead', value: 'dead' },
];

function prepararSelector(t) {
  const inyector = Injector.create({ providers: [] });
  t.after(() => inyector.destroy());
  return runInInjectionContext(inyector, () => new SelectComponent());
}

test('contrato público, model value y valores iniciales del selector', (t) => {
  const selector = prepararSelector(t);
  const contrato = reflectComponentType(SelectComponent);

  assert.equal(contrato.selector, 'ui-select');
  assert.equal(contrato.isStandalone, true);
  assert.deepEqual(contrato.inputs.map(entrada => entrada.templateName).sort(),
    ['disabled', 'label', 'loading', 'options', 'placeholder', 'value']);
  assert.deepEqual(contrato.outputs.map(salida => salida.templateName).sort(),
    ['selectionChange', 'valueChange']);
  assert.deepEqual(selector.options(), []);
  assert.equal(selector.value(), null);
  assert.equal(selector.tieneSeleccion(), false);
  assert.equal(selector.bloqueado(), false);
});

test('seleccionar actualiza el model y emite el objeto, incluido el valor vacío', (t) => {
  const selector = prepararSelector(t);
  // Simula las opciones que normalmente recibe mediante un binding Angular.
  selector.options = signal(opciones);
  const valores = [];
  const seleccionadas = [];
  selector.value.subscribe(valor => valores.push(valor));
  selector.selectionChange.subscribe(opcion => seleccionadas.push(opcion));

  selector.seleccionar(2);
  assert.equal(selector.value(), 'alive');
  assert.equal(selector.tieneSeleccion(), true);
  selector.seleccionar(1);
  assert.equal(selector.value(), '');
  assert.equal(selector.tieneSeleccion(), true);
  assert.deepEqual(valores, ['alive', '']);
  assert.deepEqual(seleccionadas, [opciones[1], opciones[0]]);

  selector.seleccionar(1);
  selector.seleccionar(0);
  selector.seleccionar(-1);
  selector.seleccionar(99);
  assert.equal(seleccionadas.length, 2);
});

test('loading y disabled bloquean el cambio sin emitir eventos', (t) => {
  const selector = prepararSelector(t);
  selector.options = signal(opciones);
  const cargando = signal(true);
  const deshabilitado = signal(false);
  selector.loading = cargando;
  selector.disabled = deshabilitado;
  let cambios = 0;
  selector.selectionChange.subscribe(() => cambios++);

  assert.equal(selector.bloqueado(), true);
  selector.seleccionar(2);
  cargando.set(false);
  deshabilitado.set(true);
  selector.seleccionar(2);
  assert.equal(selector.value(), null);
  assert.equal(cambios, 0);

  deshabilitado.set(false);
  selector.seleccionar(2);
  assert.equal(selector.value(), 'alive');
  assert.equal(cambios, 1);
});

test('el estado derivado refleja la sustitución de opciones y el model', (t) => {
  const selector = prepararSelector(t);
  const lista = signal(opciones);
  selector.options = lista;
  selector.value.set('dead');
  assert.equal(selector.tieneSeleccion(), true);
  lista.set([opciones[0]]);
  assert.equal(selector.tieneSeleccion(), false);
  selector.value.set('');
  assert.equal(selector.tieneSeleccion(), true);
  selector.value.set(null);
  assert.equal(selector.tieneSeleccion(), false);
});
