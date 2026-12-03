// Citas de Pantalla (spec 16). `si` decide si se muestra; `d` sale de datos/citas.js.
import { num, plural } from '../datos/citas.js';

export default {
  personaje: 'Narciso',
  citas: [
    { texto: (d) => `Llevás ${plural(d.dias, 'día anotado', 'días anotados')}. Verlo es el primer paso.` },
    { si: (d) => d.ganado > 0, texto: (d) => `Pasaste de ${num(d.partida)} h a ${num(d.hoy)} h de pantalla por día.` },
    { si: (d) => d.ganado > 0, texto: (d) => `A este ritmo recuperás ${num(d.ganado * 7)} h por semana.` },
    { si: (d) => d.ganado * 7 >= 2, texto: (d) => `Eso equivale a ${plural(Math.floor((d.ganado * 7) / 2), 'película', 'películas')} de 2 h por semana.` },
    { si: (d) => d.ganado * 365 >= 24, texto: (d) => `Sostenido un año, son ${plural(Math.floor((d.ganado * 365) / 24), 'día entero', 'días enteros')} para vos.` },
    { si: (d) => d.hoy > 0, texto: (d) => `Hoy la pantalla ocupa ${num(d.hoy * 7)} h de tu semana. ¿Cuáles elegirías de nuevo?` },
    { si: (d) => d.falta > 0, texto: (d) => `Te faltan ${num(d.falta)} h por día para tu meta.` },
    { si: (d) => d.dias >= 3, texto: (d) => `Tu mejor día reciente fue de ${num(d.mejor)} h. ¿Qué hiciste ese día?` },
    { si: (d) => d.enMeta > 0, texto: (d) => `Días en la meta entre tus últimos registros: ${d.enMeta}. Ese tiempo fue tuyo.` },
    { si: (d) => d.ganado <= 0, texto: (d) => `Hoy promediás ${num(d.hoy)} h. Probá un rato corto sin el celular.` },
  ],
};
