// Autochequeo del reducer. Correr: cd app && npx tsx src/demo/estado.check.ts
import { inicial, reducir } from './estado'
import { OBJETOS, ESCENA_REFERENCIA } from './objetos/registro'

const ok = (c: boolean, m: string) => { if (!c) throw new Error('FALLA: ' + m) }
const n = (s: typeof inicial, tipo: string) => s.items.filter((i) => i.tipo === tipo).length

// alternar: pone y saca; nunca duplica
let s = reducir(inicial, { t: 'alternar', tipo: 'cama' })
ok(n(s, 'cama') === 1, 'alternar pone 1')
ok(n(reducir(s, { t: 'alternar', tipo: 'cama' }), 'cama') === 0, 'alternar otra vez saca')
ok(reducir(reducir(s, { t: 'alternar', tipo: 'cama' }), { t: 'alternar', tipo: 'cama' }).items.length === 1, 'tres veces = 1')

// grupos: todas las partes juntas, y se sacan juntas
const cuadros = OBJETOS.find((o) => o.id === 'cuadros')!
s = reducir(inicial, { t: 'alternar', tipo: 'cuadros' })
ok(n(s, 'cuadros') === cuadros.partes.length && cuadros.partes.length > 1, 'el grupo pone todas sus partes')
ok(reducir(s, { t: 'alternar', tipo: 'cuadros' }).items.length === 0, 'el grupo se saca junto')
ok(reducir(inicial, { t: 'alternar', tipo: 'no-existe' }).items.length === 0, 'tipo desconocido se ignora')

// escena: uids únicos, sin duplicados de tipo, idempotente
const e = reducir(inicial, { t: 'escena', ids: ESCENA_REFERENCIA })
ok(new Set(e.items.map((i) => i.uid)).size === e.items.length, 'uid únicos')
ok(reducir(e, { t: 'escena', ids: ESCENA_REFERENCIA }).items.length === e.items.length, 'escena es idempotente')
const despues = reducir(e, { t: 'alternar', tipo: 'libro' })
ok(new Set(despues.items.map((i) => i.uid)).size === despues.items.length, 'uid únicos tras alternar')

// aleatorizar conserva la cantidad y usa el azar inyectado sobre el piso
const r = reducir(e, { t: 'aleatorizar', azar: () => 0.75 })
ok(r.items.length === e.items.length, 'aleatorizar conserva la cantidad')
ok(r.items[0].col.pos[0] === 1 && r.items[0].col.pos[1] === 0, 'aleatorizar usa el azar inyectado, sobre el piso')

ok(reducir(e, { t: 'vaciar' }).items.length === 0, 'vaciar')
ok(reducir(inicial, { t: 'base' }).ocultarBase === !inicial.ocultarBase, 'toggle base')
console.log('estado.check OK')
