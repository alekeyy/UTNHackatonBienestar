// Autochequeo del reducer. Correr: cd app && npx tsx src/demo/estado.check.ts
import { inicial, reducir } from './estado'
import { OBJETOS } from './objetos/registro'

const ok = (c: boolean, m: string) => { if (!c) throw new Error('FALLA: ' + m) }

let s = inicial
const camas = OBJETOS.find((o) => o.id === 'cama')!
for (let i = 0; i <= camas.slots.length; i++) s = reducir(s, { t: 'agregar', tipo: 'cama' })
ok(s.items.length === camas.slots.length + 1, 'agregar suma uno por vez')
ok(s.items[camas.slots.length].col === camas.slots[0], 'los slots dan la vuelta')
ok(new Set(s.items.map((i) => i.uid)).size === s.items.length, 'uid únicos')
ok(reducir(s, { t: 'agregar', tipo: 'no-existe' }) === s, 'tipo desconocido se ignora')

const r = reducir(s, { t: 'aleatorizar', azar: () => 0.75 })
ok(r.items.length === s.items.length, 'aleatorizar conserva la cantidad')
ok(r.items[0].col.pos[0] === 1 && r.items[0].col.pos[1] === 0, 'aleatorizar usa el azar inyectado, sobre el piso')

ok(reducir(s, { t: 'quitarUltimo' }).items.length === s.items.length - 1, 'quitarUltimo')
ok(reducir(s, { t: 'vaciar' }).items.length === 0, 'vaciar')
ok(reducir(inicial, { t: 'base' }).ocultarBase === !inicial.ocultarBase, 'toggle base')
console.log('estado.check OK')
