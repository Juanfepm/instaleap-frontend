const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
// Validación aislada del prototipo; no sustituye las pruebas de Angular.
const raiz = path.resolve(__dirname, '../..');
const archivo = path.join(raiz, 'docs/mockups/prototipo-visual.html');
const html = fs.readFileSync(archivo, 'utf8');
const parse5 = require(path.join(raiz,'node_modules/parse5'));
const postcss = require(path.join(raiz,'node_modules/postcss'));
const errores = [];
const arbol = parse5.parse(html, {onParseError: error => errores.push(error)});
assert.deepEqual(errores, [], 'HTML sin errores de análisis');
const ids = new Set();
const atributos = [];
function recorrer(nodo) {
  const props = Object.fromEntries((nodo.attrs || []).map(x=>[x.name,x.value]));
  if (props.id) { assert(!ids.has(props.id),'ID duplicado: '+props.id); ids.add(props.id); }
  if (props.src) assert(fs.existsSync(path.resolve(path.dirname(archivo),props.src)),'Recurso no encontrado: '+props.src);
  if (props.for) atributos.push(props.for);
  for (const hijo of nodo.childNodes || []) recorrer(hijo);
}
recorrer(arbol);
for (const atributo of atributos) assert(ids.has(atributo),'Etiqueta sin control');
const css=html.match(/<style>([\s\S]*?)<\/style>/)[1];
const reglas=postcss.parse(css);
for (const coincidencia of css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
  const ruta = coincidencia[1];
  if (!ruta.startsWith('data:') && !ruta.startsWith('http')) {
    assert(fs.existsSync(path.resolve(path.dirname(archivo), ruta)), 'Recurso CSS no encontrado: '+ruta);
  }
}
const media=[];
reglas.walkAtRules('media', regla=>media.push(regla.params));
assert(media.some(x=>x.includes('1024px')));
assert(media.some(x=>x.includes('1536px')));
for (const selector of ['#aplicacion','#encabezado','#contenido','#filtros','#resultados','#contenedor-tabla','#tabla-registros','#pie']) {
  assert(ids.has(selector.slice(1)), 'Falta ID estructural: '+selector);
}
assert(css.includes('overflow: hidden;'));
assert(css.includes('#contenedor-tabla') && css.includes('overflow: auto;'));
assert(css.includes('position: sticky;') && css.includes('top: 0;'));
assert(css.includes('height: 88px; width: 88px;'));
assert(css.includes('height: 96px; width: 96px;'));
const archivoWireframe = path.join(raiz,'docs/mockups/maquetacion.html');
const wireframe=fs.readFileSync(archivoWireframe,'utf8');
const erroresWireframe=[];
parse5.parse(wireframe,{onParseError:error=>erroresWireframe.push(error)});
assert.deepEqual(erroresWireframe,[]);
assert(!wireframe.includes('<script>'),'Wireframe sin scripts');
for (const id of ['aplicacion','encabezado','contenido','filtros','resultados','contenedor-tabla','tabla-registros','pie','paginacion-superior','paginacion-inferior','panel-dialogo','episodios-detalle']) {
  assert.equal((wireframe.match(new RegExp('id="'+id+'"','g'))||[]).length>=1,true);
}
const codigo=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const nodos = new Map();
function elemento(selector) {
  if (!nodos.has(selector)) nodos.set(selector, {
    value: selector==='#recurso'?'personajes':'',
    innerHTML:'',textContent:'',hidden:false,disabled:false,open:false,isConnected:true,
    atributos:{},eventos:{},
    addEventListener(nombre,funcion){this.eventos[nombre]=funcion;},
    setAttribute(nombre,valor){this.atributos[nombre]=valor;},
    removeAttribute(nombre){delete this.atributos[nombre];},
    showModal(){this.open=true;},
    close(){this.open=false;this.eventos.close?.();},
    focus(){}
  });
  return nodos.get(selector);
}
const documento = {
  querySelector: elemento,
  querySelectorAll: () => [elemento('.cerrar-1'),elemento('.cerrar-2')],
  activeElement: elemento('#recurso'),
  addEventListener(){}
};
const contexto = vm.createContext({document:documento, location:{search:''}, URLSearchParams, console});
vm.runInContext(codigo,contexto);
const ejecutar=x=>vm.runInContext(x,contexto);
assert.equal(ejecutar('registrosVisibles().length'),4);
assert(elemento('#paginacion-superior').innerHTML.includes('1 / 42'));
assert.equal(elemento('#paginacion-superior').innerHTML,elemento('#paginacion-inferior').innerHTML);
ejecutar('paginaActual = totalPaginas(); renderizar()');
assert(elemento('#paginacion-superior').innerHTML.includes('42 / 42'));
ejecutar('paginaActual = 1; renderizar()');
ejecutar("selectorEstado.value = 'Dead'; cambiarVista('datos')");
assert.equal(ejecutar('registrosVisibles().length'),1);
assert(elemento('#cuerpo-tabla').innerHTML.includes('Adjudicator Rick'));
assert(elemento('#cuerpo-tabla').innerHTML.includes('/api/character/avatar/8.jpeg'));
assert(elemento('#cuerpo-tabla').innerHTML.includes('Species'));
assert(elemento('#cuerpo-tabla').innerHTML.includes('contenido_mas'));
assert(elemento('#cuerpo-tabla').innerHTML.includes('View details for Adjudicator Rick'));
assert(elemento('#cabecera-tabla').innerHTML.includes('Details'));
ejecutar("cambiarVista('detalle')");
assert(elemento('#dialogo-detalle').open);
assert(elemento('#ficha-detalle').innerHTML.includes('Episodes'));
assert(elemento('#ficha-detalle').innerHTML.includes('Show episode names'));
assert(elemento('#ficha-detalle').innerHTML.includes('API references'));
elemento('#dialogo-detalle').close();
ejecutar("cambiarVista('confirmacion')");
assert(elemento('#dialogo-confirmacion').open);
elemento('#dialogo-confirmacion').close();
assert.equal(ejecutar('registrosVisibles().length'),1);
ejecutar("cambiarVista('confirmacion')");
elemento('#confirmar-eliminacion').eventos.click();
assert.equal(ejecutar('registrosVisibles().length'),0);
assert(elemento('#mensaje-estado').innerHTML.includes('No results found'));
ejecutar("cambiarVista('restablecer')");
assert.equal(ejecutar('registrosVisibles().length'),4);
ejecutar("selectorRecurso.value='ubicaciones'; cambiarVista('datos')");
assert(elemento('#filtro-estado').disabled);
assert(elemento('#cabecera-tabla').innerHTML.includes('Dimension'));
assert(elemento('#cuerpo-tabla').innerHTML.includes('dummy-ubicacion.png'));
assert(elemento('#cuerpo-tabla').innerHTML.includes('Dimension C-137'));
ejecutar("cambiarVista('carga')");
assert.equal(elemento('#contenedor-tabla').atributos['aria-busy'],'true');
assert(elemento('#cuerpo-tabla').innerHTML.includes('esqueleto'));
ejecutar("cambiarVista('error')");
assert.equal(elemento('#mensaje-estado').atributos.role,'alert');
ejecutar("selectorRecurso.value='episodios'; cambiarVista('datos')");
assert(elemento('#cabecera-tabla').innerHTML.includes('Air date'));
assert(elemento('#cuerpo-tabla').innerHTML.includes('dummy-episodio.png'));
assert(elemento('#cuerpo-tabla').innerHTML.includes('Characters</span><span>19'));
console.log('VALIDADO: HTML, CSS, rutas, etiquetas, IDs, breakpoints y lógica de estados/filtros/detalles/eliminación local con DOM simulado.');
console.log('No equivale a una prueba de navegador real.');
