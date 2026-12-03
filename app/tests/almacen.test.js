import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  crearAlmacen,
  crearStorageEnMemoria,
  CLAVE_STORAGE,
  CLAVE_RESPALDO,
  ErrorDeDatos,
  sumarDias,
  deFechaISO,
  queVerAlEntrar,
} from '../src/datos/index.js';

const HOY = '2026-12-02';
const nuevo = (storage = crearStorageEnMemoria()) => crearAlmacen({ storage, hoy: () => HOY });

test('guardar requiere configurar el hábito primero', () => {
  const a = nuevo();
  assert.throws(() => a.guardarRegistro('fumar', HOY, 5), ErrorDeDatos);
});

test('configuración inválida: meta igual a partida', () => {
  const a = nuevo();
  assert.throws(() => a.configurarHabito('fumar', { puntoDePartida: 10, meta: 10 }), /distinto/);
});

test('la meta va en la dirección que mejora', () => {
  const a = nuevo();
  assert.throws(() => a.configurarHabito('fumar', { puntoDePartida: 10, meta: 12 }), /menor/);
  assert.throws(() => a.configurarHabito('celular', { puntoDePartida: 4, meta: 5 }), /menor/);
  assert.throws(() => a.configurarHabito('sueno', { puntoDePartida: 7, meta: 6 }), /mayor/);
  assert.equal(a.calcularEstado('fumar').configurado, false); // nada quedó guardado
});

test('lo declarado no se puede cambiar; reiniciar borra todo y permite declarar de nuevo', () => {
  const storage = crearStorageEnMemoria();
  const a = nuevo(storage);
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', HOY, 2);
  assert.throws(() => a.configurarHabito('fumar', { puntoDePartida: 20, meta: 1 }), /ya está declarado/);
  assert.equal(a.calcularEstado('fumar').puntoDePartida, 15);

  let avisos = 0;
  a.suscribir(() => avisos++);
  a.borrarHabito('fumar');
  assert.equal(avisos, 1);
  const ev = nuevo(storage).calcularEstado('fumar'); // otra instancia: también se borró del storage
  assert.equal(ev.configurado, false);
  assert.equal(ev.desbloqueada, false);
  assert.equal(ev.trofeo, false);
  a.configurarHabito('fumar', { puntoDePartida: 20, meta: 10 });
  assert.equal(a.calcularEstado('fumar').diasCargados, 0);
});

test('hábito fuera del catálogo', () => {
  assert.throws(() => nuevo().calcularEstado('cafe'), ErrorDeDatos);
});

test('no se cargan días futuros', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  assert.throws(() => a.guardarRegistro('fumar', '2026-12-03', 5), /futuros/);
});

test('carga retroactiva sin límite', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', '2019-01-01', 5);
  assert.equal(a.obtenerRegistro('fumar', '2019-01-01'), 5);
});

test('validación de valores', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.configurarHabito('sueno', { puntoDePartida: 5, meta: 8 });
  assert.throws(() => a.guardarRegistro('fumar', HOY, -1), ErrorDeDatos);
  assert.throws(() => a.guardarRegistro('fumar', HOY, 2.5), /entero/);
  assert.throws(() => a.guardarRegistro('sueno', HOY, 25), ErrorDeDatos);
  assert.throws(() => a.guardarRegistro('sueno', HOY, 'abc'), ErrorDeDatos);
  a.guardarRegistro('sueno', HOY, '7,5'); // coma decimal desde un input
  assert.equal(a.obtenerRegistro('sueno', HOY), 7.5);
});

test('fechas inválidas', () => {
  assert.throws(() => deFechaISO('2026-02-30'), ErrorDeDatos);
  assert.throws(() => deFechaISO('2/12/2026'), ErrorDeDatos);
  assert.equal(sumarDias('2026-12-31', 1), '2027-01-01');
});

test('editar un día reemplaza el valor', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', HOY, 10);
  a.guardarRegistro('fumar', HOY, 4);
  assert.equal(a.obtenerRegistro('fumar', HOY), 4);
  assert.equal(a.calcularEstado('fumar').diasCargados, 1);
});

test('guardarRegistro informa el cambio de estado para animar', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  const r1 = a.guardarRegistro('fumar', '2026-11-30', 14);
  assert.equal(r1.antes.desbloqueada, false);
  assert.equal(r1.despues.desbloqueada, true);
  assert.equal(r1.despues.estado, 1);
  const r2 = a.guardarRegistro('fumar', '2026-12-01', 2); // promedio 8 -> 58%
  assert.equal(r2.cambioDeEstado, true);
  assert.equal(r2.antes.estado, 1);
  assert.equal(r2.despues.estado, 2);
});

test('persiste en storage y se recupera en otra instancia', () => {
  const storage = crearStorageEnMemoria();
  const a = nuevo(storage);
  a.configurarHabito('celular', { puntoDePartida: 6, meta: 2 });
  a.guardarRegistro('celular', HOY, 3);
  assert.ok(storage.getItem(CLAVE_STORAGE));
  const b = nuevo(storage);
  assert.equal(b.obtenerRegistro('celular', HOY), 3);
});

test('storage corrupto arranca vacío sin romper', () => {
  const storage = crearStorageEnMemoria();
  storage.setItem(CLAVE_STORAGE, '{no es json');
  assert.equal(nuevo(storage).calcularEstado('fumar').desbloqueada, false);
});

test('el trofeo es permanente aunque se editen días', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  const r = a.guardarRegistro('fumar', HOY, 2);
  assert.equal(r.trofeoNuevo, true);
  a.guardarRegistro('fumar', HOY, 14); // edita el día que dio el trofeo
  const ev = a.calcularEstado('fumar');
  assert.equal(ev.alcanzoMeta, false);
  assert.equal(ev.trofeo, true);
  assert.equal(ev.trofeoObtenido, HOY);
});

test('resumen devuelve las 3 habitaciones', () => {
  const r = nuevo().resumen();
  assert.deepEqual(
    r.map((h) => h.id),
    ['sueno', 'celular', 'fumar']
  );
  assert.ok(r.every((h) => !h.desbloqueada));
});

test('suscribir notifica cambios', () => {
  const a = nuevo();
  const eventos = [];
  const salir = a.suscribir((e) => eventos.push(e));
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', HOY, 10);
  salir();
  a.guardarRegistro('fumar', HOY, 9);
  assert.equal(eventos.length, 2);
});

test('borrarRegistro vuelve el día a "sin dato"', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', HOY, 10);
  a.borrarRegistro('fumar', HOY);
  assert.equal(a.obtenerRegistro('fumar', HOY), null);
  assert.equal(a.calcularEstado('fumar').desbloqueada, false);
});

const guardadoCrudo = (valor) => {
  const storage = crearStorageEnMemoria();
  storage.setItem(CLAVE_STORAGE, typeof valor === 'string' ? valor : JSON.stringify(valor));
  return storage;
};

test('datos dañados: arranca, se puede guardar y queda una copia de lo dañado', () => {
  const dañados = [
    '{no es json',
    'null',
    { version: 1, habitos: null },
    { version: 1, habitos: [] },
    { version: 1, habitos: { fumar: null } },
    { version: 1, habitos: { fumar: { puntoDePartida: 'x', meta: 3, registros: {} } } },
    { version: 2, habitos: {} },
  ];
  for (const valor of dañados) {
    const storage = guardadoCrudo(valor);
    const crudo = storage.getItem(CLAVE_STORAGE);
    const a = nuevo(storage);
    assert.ok(a.resumen().every((h) => !h.configurado), crudo);
    a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
    assert.equal(a.guardarRegistro('fumar', HOY, 10).despues.diasCargados, 1, crudo);
    assert.equal(storage.getItem(CLAVE_RESPALDO), crudo);
  }
});

test('datos dañados: se conserva todo lo que está bien', () => {
  const storage = guardadoCrudo({
    version: 1,
    habitos: {
      fumar: { puntoDePartida: 15, meta: 3, trofeoObtenido: 7, registros: { '2026-12-01': 9, '2026-02-30': 4, '2026-11-30': 'abc', '2026-11-29': null } },
      celular: { puntoDePartida: 6, meta: 2 }, // sin registros
      sueno: { puntoDePartida: 5, meta: 8, trofeoObtenido: '2026-11-01', registros: { '2026-12-01': 7 } },
      cafe: { puntoDePartida: 1 },
    },
  });
  const { habitos } = nuevo(storage).exportar();
  assert.deepEqual(habitos.fumar, { puntoDePartida: 15, meta: 3, trofeoObtenido: null, registros: { '2026-12-01': 9 } });
  assert.deepEqual(habitos.celular.registros, {});
  assert.deepEqual(habitos.sueno, { puntoDePartida: 5, meta: 8, trofeoObtenido: '2026-11-01', registros: { '2026-12-01': 7 } });
  assert.equal('cafe' in habitos, false);
});

test('datos sanos: no se crea copia de respaldo', () => {
  const storage = crearStorageEnMemoria();
  const a = nuevo(storage);
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  a.guardarRegistro('fumar', HOY, 2);
  nuevo(storage);
  assert.equal(storage.getItem(CLAVE_RESPALDO), null);
});

test('dos pestañas: ninguna borra lo que guardó la otra', () => {
  const storage = crearStorageEnMemoria();
  const a = nuevo(storage);
  const b = nuevo(storage);
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  b.configurarHabito('sueno', { puntoDePartida: 5, meta: 8 });
  a.guardarRegistro('fumar', '2026-12-01', 5);
  b.guardarRegistro('fumar', HOY, 6);
  b.borrarRegistro('fumar', HOY);
  a.guardarRegistro('sueno', HOY, 7);
  const { habitos } = nuevo(storage).exportar();
  assert.deepEqual(habitos.fumar.registros, { '2026-12-01': 5 });
  assert.deepEqual(habitos.sueno.registros, { [HOY]: 7 });
});

test('recargar trae lo de la otra pestaña y avisa', () => {
  const storage = crearStorageEnMemoria();
  const a = nuevo(storage);
  const b = nuevo(storage);
  let avisos = 0;
  b.suscribir(() => avisos++);
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  b.recargar();
  assert.equal(b.calcularEstado('fumar').configurado, true);
  assert.equal(avisos, 1);
});

test('si no se puede guardar, se sabe y la sesión no pierde nada', () => {
  const storage = crearStorageEnMemoria();
  let lleno = true;
  const a = nuevo({ ...storage, setItem: (k, v) => { if (lleno) throw new Error('lleno'); storage.setItem(k, v); } });
  assert.equal(a.sePierdeAlRecargar(), false);
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  assert.equal(a.sePierdeAlRecargar(), true);
  a.guardarRegistro('fumar', '2026-12-01', 5);
  a.recargar();
  lleno = false;
  a.guardarRegistro('fumar', HOY, 6);
  assert.equal(a.sePierdeAlRecargar(), false);
  assert.equal(nuevo(storage).calcularEstado('fumar').diasCargados, 2);
});

test('sin localStorage disponible se sabe desde el principio', () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('bloqueado'); } });
  try {
    const a = crearAlmacen({ hoy: () => HOY });
    assert.equal(a.sePierdeAlRecargar(), true);
    a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
    a.guardarRegistro('fumar', HOY, 5);
    assert.equal(a.sePierdeAlRecargar(), true);
    assert.equal(a.calcularEstado('fumar').diasCargados, 1);
  } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  }
});

test('un valor vacío no cuenta como 0', () => {
  const a = nuevo();
  a.configurarHabito('fumar', { puntoDePartida: 15, meta: 3 });
  for (const v of ['', '  ']) assert.throws(() => a.guardarRegistro('fumar', HOY, v), ErrorDeDatos);
  assert.equal(a.calcularEstado('fumar').diasCargados, 0);
});

test('la intro se marca una vez y sobrevive a recargar la app', () => {
  const storage = crearStorageEnMemoria();
  const a = nuevo(storage);
  assert.equal(a.introVista(), false);
  a.marcarIntroVista();
  assert.equal(a.introVista(), true);
  assert.equal(nuevo(storage).introVista(), true);
});

test('sin datos guardados la intro no está vista; borrar el storage la vuelve a mostrar', () => {
  const storage = crearStorageEnMemoria();
  nuevo(storage).marcarIntroVista();
  storage.removeItem(CLAVE_STORAGE);
  assert.equal(nuevo(storage).introVista(), false);
});

test('datos de antes del campo nuevo se leen como intro no vista, sin copia de respaldo', () => {
  const storage = crearStorageEnMemoria();
  const viejo = JSON.stringify({ version: 1, habitos: {} });
  storage.setItem(CLAVE_STORAGE, viejo);
  assert.equal(nuevo(storage).introVista(), false);
  assert.equal(storage.getItem(CLAVE_RESPALDO), null);
});

test('queVerAlEntrar: intro solo la primera vez y sin datos; con datos, saludo', () => {
  const sin = [{ configurado: false }, { configurado: false }];
  const con = [{ configurado: false }, { configurado: true }];
  assert.equal(queVerAlEntrar(false, sin), 'intro');
  assert.equal(queVerAlEntrar(true, sin), 'directo');
  assert.equal(queVerAlEntrar(false, con), 'saludo'); // p. ej. ?demo=1 en un navegador nuevo
  assert.equal(queVerAlEntrar(true, con), 'saludo');
});
