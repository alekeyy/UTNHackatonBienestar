// Textos de ejemplo: los definitivos (10 por estado, con fuente si llevan cifras) los escribe el dueño del hábito (spec 13).
export default {
  ayuda: {
    texto: 'Ayuda para dejar de fumar: 0800-999-3040 (gratis)',
    url: 'https://www.argentina.gob.ar/salud/consumo-de-tabaco/preguntas-frecuentes',
  },
  frases: {
    1: [
      { texto: () => 'Estás acá, y eso ya es empezar. ¿Qué momento del día te cuesta más?' },
      { texto: () => 'No hace falta que sea todo hoy. Un paso chico también cuenta.' },
      { texto: () => 'Si un día se complica, mañana seguís desde donde estás.' },
    ],
    2: [
      { texto: () => 'Vas por buen camino. ¿Qué te ayudó esta semana?' },
      { texto: () => 'Ya hay más aire en esta habitación. Fijate qué cambió.' },
      { texto: () => 'Lo que estás haciendo se nota. Seguí a tu ritmo.' },
    ],
    3: [
      { texto: () => 'Mirá todo lo que recorriste. Este lugar lo armaste vos.' },
      { texto: () => '¿Qué le dirías a tu yo del primer día?' },
      { texto: () => 'Disfrutá el aire limpio: es tuyo.' },
    ],
  },
};
