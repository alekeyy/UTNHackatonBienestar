// Citas de Fumar (spec 16). `si` decide si se muestra; `d` sale de datos/citas.js.
import { num, plural } from '../datos/citas.js';

// Precio de referencia acordado por el equipo: US$7 el atado de 20.
const PRECIO_CIGARRILLO = 7 / 20;
const precio = { nombre: 'precio estimado de US$7 el atado de 20' };
const dolares = (porDia) => `US$${num(Math.round(porDia * 30 * PRECIO_CIGARRILLO))}`;

export default {
  personaje: 'Fénix',
  ayuda: {
    texto: 'Ayuda para dejar de fumar: 0800-999-3040 (gratis)',
    url: 'https://www.argentina.gob.ar/salud/glosario/tabaquismo',
  },
  citas: [
    { texto: (d) => `Llevás ${plural(d.dias, 'día anotado', 'días anotados')}. Mirar el número también es avanzar.` },
    { si: (d) => d.ganado > 0, texto: (d) => `Empezaste en ${num(d.partida)} por día y hoy promediás ${num(d.hoy)}.` },
    { si: (d) => d.ganado * 7 >= 1, texto: (d) => `A este ritmo son ${plural(Math.round(d.ganado * 7), 'cigarrillo', 'cigarrillos')} menos por semana.` },
    { si: (d) => d.ganado > 0, texto: (d) => `A este ritmo, en 30 días quedan ${dolares(d.ganado)} en tu bolsillo.`, fuente: precio },
    { si: (d) => d.hoy > 0, texto: (d) => `Hoy el cigarrillo te cuesta unos ${dolares(d.hoy)} por mes.`, fuente: precio },
    { si: (d) => d.falta > 0, texto: (d) => `Estás a ${num(d.falta)} por día de tu meta.` },
    { si: (d) => d.dias >= 3, texto: (d) => `Tu mejor día reciente fue de ${num(d.mejor)}. ¿Qué tuvo de distinto?` },
    { si: (d) => d.enMeta > 0, texto: (d) => `Días en la meta entre tus últimos registros: ${d.enMeta}. Ya sabés cómo se siente.` },
    { si: (d) => d.pct >= 50, texto: (d) => `Recorriste el ${d.pct}% del camino.` },
    { si: (d) => d.ganado <= 0, texto: (d) => `Hoy promediás ${num(d.hoy)}. No borra nada: desde acá se sigue.` },
  ],
};
