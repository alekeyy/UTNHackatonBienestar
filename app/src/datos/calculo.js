// Cálculo puro de estado, progreso y tendencia. Sin localStorage ni DOM.
// Ver specs/01-modulo-datos.md (rama main).
//
// El estado se deriva REPRODUCIENDO los días cargados en orden cronológico.
// Así la zona de tolerancia (histéresis) es determinista aunque el usuario
// cargue o edite días del pasado, y de paso se obtiene el historial de
// cambios de estado para la galería.

export const VENTANA_PROMEDIO = 7;    // últimos N días CARGADOS
export const UMBRAL_ESTADO_2 = 0.4;
export const UMBRAL_ESTADO_3 = 0.8;
export const TOLERANCIA = 0.05;       // para BAJAR hay que caer 5 puntos bajo el umbral
export const MIN_DIAS_CURVA = 3;
export const UMBRAL_TENDENCIA = 0.05; // fracción del rango |partida − meta|

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const promedio = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Progreso 0..1. Sirve igual para "más es mejor" y "menos es mejor". */
export function calcularProgreso(puntoDePartida, meta, promedioReciente) {
  return clamp01((puntoDePartida - promedioReciente) / (puntoDePartida - meta));
}

/** Estado 1/2/3 por umbrales, con histéresis si se conoce el estado previo. */
export function estadoPorProgreso(progreso, estadoPrevio = null) {
  const subir = progreso >= UMBRAL_ESTADO_3 ? 3 : progreso >= UMBRAL_ESTADO_2 ? 2 : 1;
  if (estadoPrevio == null || subir >= estadoPrevio) return subir;
  // Quiere bajar: solo baja si cae más allá de la tolerancia.
  const conTolerancia =
    progreso >= UMBRAL_ESTADO_3 - TOLERANCIA ? 3 : progreso >= UMBRAL_ESTADO_2 - TOLERANCIA ? 2 : 1;
  return Math.min(estadoPrevio, conTolerancia);
}

/** Registros {fecha: valor} -> [{fecha, valor}] ordenado por fecha. */
export function ordenarRegistros(registros = {}) {
  return Object.keys(registros)
    .sort()
    .map((fecha) => ({ fecha, valor: registros[fecha] }));
}

/**
 * Tendencia de los últimos días cargados: compara la mitad más reciente
 * contra la mitad anterior en la dirección "mejor es".
 */
export function calcularTendencia(serie, puntoDePartida, meta) {
  if (serie.length < MIN_DIAS_CURVA) return null;
  const ventana = serie.slice(-VENTANA_PROMEDIO).map((r) => r.valor);
  const mitad = Math.floor(ventana.length / 2);
  const anterior = promedio(ventana.slice(0, mitad));
  const reciente = promedio(ventana.slice(-mitad));
  const direccion = Math.sign(meta - puntoDePartida); // +1 si más es mejor
  const mejora = (reciente - anterior) * direccion;
  const umbral = UMBRAL_TENDENCIA * Math.abs(puntoDePartida - meta);
  if (mejora > umbral) return 'mejora';
  if (mejora < -umbral) return 'empeora';
  return 'estable';
}

/**
 * Evalúa un hábito completo.
 * @param {{puntoDePartida:number, meta:number, registros:Object<string,number>}} habito
 */
export function evaluarHabito(habito) {
  const { puntoDePartida, meta } = habito ?? {};
  const serie = ordenarRegistros(habito?.registros);
  const vacio = {
    desbloqueada: false,
    diasCargados: 0,
    promedioReciente: null,
    progreso: 0,
    estado: 1,
    tendencia: null,
    puedeMostrarCurva: false,
    alcanzoMeta: false,
    fechaPrimeraMeta: null,
    historial: [],
    cambios: [],
  };
  if (serie.length === 0 || puntoDePartida == null || meta == null) return vacio;

  const historial = [];
  const cambios = [];
  let estado = null;
  let fechaPrimeraMeta = null;
  let promedioReciente = null;
  let progreso = 0;

  for (let i = 0; i < serie.length; i++) {
    const ventana = serie.slice(Math.max(0, i + 1 - VENTANA_PROMEDIO), i + 1);
    promedioReciente = promedio(ventana.map((r) => r.valor));
    progreso = calcularProgreso(puntoDePartida, meta, promedioReciente);
    const nuevo = estadoPorProgreso(progreso, estado);
    const { fecha } = serie[i];
    if (estado !== null && nuevo !== estado) cambios.push({ fecha, de: estado, a: nuevo });
    estado = nuevo;
    if (progreso >= 1 && fechaPrimeraMeta === null) fechaPrimeraMeta = fecha;
    historial.push({ fecha, valor: serie[i].valor, promedioReciente, progreso, estado });
  }

  return {
    desbloqueada: true,
    diasCargados: serie.length,
    promedioReciente,
    progreso,
    estado,
    tendencia: calcularTendencia(serie, puntoDePartida, meta),
    puedeMostrarCurva: serie.length >= MIN_DIAS_CURVA,
    alcanzoMeta: progreso >= 1,
    fechaPrimeraMeta,
    historial,
    cambios,
  };
}
