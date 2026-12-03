// Las habitaciones no dependen entre sí (specs/18-habitaciones-desacopladas.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('../src', import.meta.url));
const HABITACIONES = join(SRC, 'mundo', 'habitaciones');
const IDS = ['fumar', 'celular', 'sueno'];

const archivos = readdirSync(SRC, { recursive: true })
  .filter((f) => /\.(ts|tsx|js)$/.test(f))
  .map((f) => join(SRC, f));
const imports = (archivo) => [...readFileSync(archivo, 'utf8').replace(/^\s*\/\/.*$/gm, '').matchAll(/(?:from|import)\s+'(\.[^']+)'/g)]
  .map((m) => resolve(dirname(archivo), m[1]));
const existe = (ruta) => ['', '.ts', '.tsx', '.js', '/index.ts', '/index.js'].some((fin) => existsSync(ruta + fin) && (fin || /\.\w+$/.test(ruta)));
/** 'fumar', 'celular', 'sueno' o null según a qué habitación pertenece una ruta. */
const duenio = (ruta) => {
  const [carpeta] = relative(HABITACIONES, ruta).split(sep);
  if (IDS.includes(carpeta)) return carpeta;
  const frase = relative(join(SRC, 'frases'), ruta).replace(/\.js$/, '');
  return IDS.includes(frase) ? frase : null;
};

test('todos los imports relativos apuntan a un archivo que existe', () => {
  const rotos = archivos.flatMap((a) => imports(a).filter((i) => !existe(i)).map((i) => `${relative(SRC, a)} -> ${relative(SRC, i)}`));
  assert.deepEqual(rotos, []);
});

test('una habitación no importa nada de otra', () => {
  const cruces = archivos.flatMap((a) => imports(a)
    .filter((i) => duenio(a) && duenio(i) && duenio(a) !== duenio(i))
    .map((i) => `${relative(SRC, a)} -> ${relative(SRC, i)}`));
  assert.deepEqual(cruces, []);
});

test('cada habitación tiene sus propios archivos', () => {
  for (const id of IDS) {
    for (const f of ['sala.ts', 'objetos.tsx', 'personaje.tsx', 'efecto.tsx']) {
      assert.ok(existsSync(join(HABITACIONES, id, f)), `${id}/${f}`);
    }
  }
});

test('cada objeto que usa una habitación está en su propio catálogo', () => {
  for (const id of IDS) {
    const sala = readFileSync(join(HABITACIONES, id, 'sala.ts'), 'utf8').split('objetos:')[1];
    const catalogo = readFileSync(join(HABITACIONES, id, 'objetos.tsx'), 'utf8');
    for (const [, objeto] of sala.matchAll(/id: '(\w+)'/g)) assert.match(catalogo, new RegExp(`^  ${objeto}: `, 'm'), `${id}: ${objeto}`);
  }
});

test('la intro solo toma la paleta del resto del juego', () => {
  const INTRO = join(SRC, 'intro') + sep;
  const afuera = archivos.filter((a) => a.startsWith(INTRO))
    .flatMap((a) => imports(a))
    .filter((i) => !i.startsWith(INTRO) && relative(SRC, i) !== join('mundo', 'paleta.ts'));
  assert.deepEqual(afuera, []);
});
