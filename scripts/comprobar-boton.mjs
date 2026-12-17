import '@angular/compiler';
import { Injector, reflectComponentType, runInInjectionContext, signal } from '@angular/core';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ButtonComponent } from '../dist/ui-lib/fesm2022/ui-lib.mjs';

function prepararBoton(t) {
  const inyector = Injector.create({ providers: [] });
  t.after(() => inyector.destroy());
  return runInInjectionContext(inyector, () => new ButtonComponent());
}

test('contrato público y valores iniciales del botón', (t) => {
  const boton = prepararBoton(t);
  const contrato = reflectComponentType(ButtonComponent);

  assert.equal(contrato.selector, 'ui-button');
  assert.equal(contrato.isStandalone, true);
  assert.deepEqual(contrato.inputs.map(entrada => entrada.templateName).sort(),
    ['disabled', 'label', 'loading', 'size', 'variant']);
  assert.deepEqual(contrato.outputs.map(salida => salida.templateName), ['clicked']);
  assert.equal(boton.variant(), 'primary');
  assert.equal(boton.size(), 'md');
  assert.equal(boton.disabled(), false);
  assert.equal(boton.loading(), false);
  assert.equal(boton.bloqueado(), false);
});

test('emite clicked sin datos al pulsar el botón habilitado', (t) => {
  const boton = prepararBoton(t);
  const eventos = [];
  boton.clicked.subscribe(evento => eventos.push(evento));

  boton.alPulsar();
  assert.deepEqual(eventos, [undefined]);
});

test('bloquea clics durante disabled/loading y vuelve a permitirlos', (t) => {
  const boton = prepararBoton(t);
  const deshabilitado = signal(false);
  const cargando = signal(false);

  // Dobles de prueba para las entradas que normalmente establece Angular.
  // Se prueba la lógica del componente sin DOM ni dependencias adicionales.
  boton.disabled = deshabilitado;
  boton.loading = cargando;
  let clics = 0;
  boton.clicked.subscribe(() => clics++);

  deshabilitado.set(true);
  assert.equal(boton.bloqueado(), true);
  boton.alPulsar();
  assert.equal(clics, 0);

  deshabilitado.set(false);
  cargando.set(true);
  assert.equal(boton.bloqueado(), true);
  boton.alPulsar();
  assert.equal(clics, 0);

  deshabilitado.set(true);
  boton.alPulsar();
  assert.equal(clics, 0);

  deshabilitado.set(false);
  cargando.set(false);
  assert.equal(boton.bloqueado(), false);
  boton.alPulsar();
  assert.equal(clics, 1);
});
