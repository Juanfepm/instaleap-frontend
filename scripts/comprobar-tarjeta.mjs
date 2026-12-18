import '@angular/compiler';
import { Injector, reflectComponentType, runInInjectionContext } from '@angular/core';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CardComponent } from '../dist/ui-lib/fesm2022/ui-lib.mjs';

function prepararTarjeta(t) {
  const inyector = Injector.create({ providers: [] });
  t.after(() => inyector.destroy());
  return runInInjectionContext(inyector, () => new CardComponent());
}

test('contrato público y valores iniciales de la tarjeta', (t) => {
  const tarjeta = prepararTarjeta(t);
  const contrato = reflectComponentType(CardComponent);

  assert.equal(contrato.selector, 'ui-card');
  assert.equal(contrato.isStandalone, true);
  assert.deepEqual(contrato.inputs.map(entrada => entrada.templateName).sort(),
    ['elevation', 'subtitle', 'title']);
  assert.deepEqual(contrato.outputs.map(salida => salida.templateName), ['headerClicked']);
  assert.equal(tarjeta.subtitle(), null);
  assert.equal(tarjeta.elevation(), 'flat');
});

test('el encabezado emite headerClicked sin enviar datos', (t) => {
  const tarjeta = prepararTarjeta(t);
  const eventos = [];
  tarjeta.headerClicked.subscribe(evento => eventos.push(evento));

  tarjeta.alPulsarEncabezado();
  tarjeta.alPulsarEncabezado();
  assert.deepEqual(eventos, [undefined, undefined]);
});

test('el componente compilado admite proyección de contenido sin restricciones', () => {
  const contrato = reflectComponentType(CardComponent);
  assert.deepEqual(contrato.ngContentSelectors, ['[card-header-action]', '*']);
});
