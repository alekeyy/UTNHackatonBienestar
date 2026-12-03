// Citas de Sueño (spec 16). `si` decide si se muestra; `d` sale de datos/citas.js.
import { num, plural } from '../datos/citas.js';

const consenso = {
  nombre: 'Consenso AASM y Sleep Research Society, 2015',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/',
};

export default {
  personaje: 'Morfeo',
  citas: [
    { texto: (d) => `Llevás ${plural(d.dias, 'noche anotada', 'noches anotadas')}.` },
    { si: (d) => d.ganado > 0, texto: (d) => `Pasaste de ${num(d.partida)} h a ${num(d.hoy)} h por noche.` },
    { si: (d) => d.ganado > 0, texto: (d) => `A este ritmo sumás ${num(d.ganado * 7)} h de sueño por semana.` },
    { si: (d) => d.ganado > 0, texto: (d) => `En 30 noches serían ${num(d.ganado * 30)} h más de descanso.` },
    { si: (d) => d.hoy < 7, texto: (d) => `Promediás ${num(d.hoy)} h. De 18 a 60 años se recomiendan 7 o más.`, fuente: consenso },
    { si: (d) => d.hoy >= 7, texto: (d) => `Promediás ${num(d.hoy)} h, dentro de lo recomendado de 18 a 60 años.`, fuente: consenso },
    { si: (d) => d.falta > 0, texto: (d) => `Te faltan ${num(d.falta)} h para tu meta. ¿Podés acostarte un poco antes?` },
    { si: (d) => d.dias >= 3, texto: (d) => `Tu mejor noche reciente fue de ${num(d.mejor)} h. ¿Qué hiciste antes?` },
    { si: (d) => d.enMeta > 0, texto: (d) => `Noches en la meta entre tus últimos registros: ${d.enMeta}.` },
    { si: (d) => d.ganado <= 0, texto: (d) => `Hoy promediás ${num(d.hoy)} h. Una mala racha no define el camino.` },
  ],
};
