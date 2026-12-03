// Toca el loop de patrones.js con la Web Audio API del navegador: sin dependencias ni archivos de audio (spec 26).
import { ESTADO_NEUTRO, MUSICA_POR_ESTADO, PASOS, armarPatron, frecuenciaDeMidi } from './patrones.js'

type Estado = 1 | 2 | 3
type Nota = ReturnType<typeof armarPatron>[number]

const VOLUMEN = 0.12 // bajo: es fondo
const ANTICIPACION = 0.12 // s de notas programadas por adelantado
const DESLIZ = 3 // s que tardan tempo, filtro y reverb en llegar al estado nuevo

const notasPorPaso = (estado: Estado) => {
  const pasos: Nota[][] = Array.from({ length: PASOS }, () => [])
  for (const nota of armarPatron(estado)) pasos[nota.paso].push(nota)
  return pasos
}

// Reverb con un impulso de ruido que se apaga: suena a sala sin cargar un archivo.
function crearReverb(ctx: AudioContext, segundos = 4.5) {
  const largo = Math.floor(ctx.sampleRate * segundos)
  const impulso = ctx.createBuffer(2, largo, ctx.sampleRate)
  for (let canal = 0; canal < 2; canal++) {
    const datos = impulso.getChannelData(canal)
    for (let i = 0; i < largo; i++) datos[i] = (Math.random() * 2 - 1) * (1 - i / largo) ** 3
  }
  const reverb = ctx.createConvolver()
  reverb.buffer = impulso
  return reverb
}

function crearMezcla(ctx: AudioContext, estado: Estado) {
  const m = MUSICA_POR_ESTADO[estado]
  const filtro = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: m.filtro })
  const seco = new GainNode(ctx, { gain: 1 - m.reverb })
  const mojado = new GainNode(ctx, { gain: m.reverb })
  const maestro = new GainNode(ctx, { gain: 0 })
  filtro.connect(seco).connect(maestro)
  filtro.connect(crearReverb(ctx)).connect(mojado).connect(maestro)
  maestro.connect(ctx.destination)
  return { filtro, seco, mojado, maestro }
}

export function crearMotorMusical() {
  let ctx: AudioContext | null = null
  let mezcla: ReturnType<typeof crearMezcla> | null = null
  let estado: Estado = ESTADO_NEUTRO
  let pendiente: Estado = estado
  let pasos = notasPorPaso(estado)
  let paso = 0
  let proximo = 0 // segundo de ctx en que suena el próximo paso
  let silenciada = false
  let rampa = { desde: MUSICA_POR_ESTADO[estado].tempo, hasta: MUSICA_POR_ESTADO[estado].tempo, inicio: 0 }

  const tempoEn = (t: number) => rampa.desde + (rampa.hasta - rampa.desde) * Math.min(1, Math.max(0, (t - rampa.inicio) / DESLIZ))

  function tocar(nota: Nota, t: number, segundos: number) {
    if (!ctx || !mezcla) return
    const pico = nota.intensidad * (nota.capa === 'bajo' ? 0.5 : 0.25)
    for (const midi of nota.notas) {
      const oscilador = new OscillatorNode(ctx, { type: nota.capa === 'bajo' ? 'sine' : 'triangle', frequency: frecuenciaDeMidi(midi) })
      const envolvente = new GainNode(ctx, { gain: 0 })
      // golpe corto y decaimiento largo: se acerca a un piano
      envolvente.gain.setValueAtTime(0, t)
      envolvente.gain.linearRampToValueAtTime(pico, t + 0.006)
      envolvente.gain.setTargetAtTime(pico * 0.08, t + 0.006, 0.45)
      envolvente.gain.setTargetAtTime(0, t + segundos, 0.35)
      oscilador.connect(envolvente).connect(mezcla.filtro)
      oscilador.start(t)
      oscilador.stop(t + segundos + 2)
    }
  }

  function programarNotas() {
    if (!ctx) return
    if (proximo < ctx.currentTime - 0.2) proximo = ctx.currentTime // la pestaña estuvo en segundo plano: no ponerse al día de golpe
    while (proximo < ctx.currentTime + ANTICIPACION) {
      const posicion = paso % PASOS
      if (posicion % 16 === 0 && pendiente !== estado) { estado = pendiente; pasos = notasPorPaso(estado) } // en la línea de compás
      const semicorchea = 60 / tempoEn(proximo) / 4
      for (const nota of pasos[posicion]) tocar(nota, proximo + Math.random() * 0.01, nota.duracion * semicorchea)
      proximo += semicorchea
      paso++
    }
  }

  function arrancar() {
    if (!ctx) {
      ctx = new AudioContext()
      mezcla = crearMezcla(ctx, estado)
      mezcla.maestro.gain.setTargetAtTime(silenciada ? 0 : VOLUMEN, ctx.currentTime, 0.3)
      proximo = ctx.currentTime + 0.05
      window.setInterval(programarNotas, 25)
    }
    void ctx.resume()
  }

  function cambiarEstado(nuevo: Estado) {
    if (nuevo === pendiente) return
    pendiente = nuevo
    const m = MUSICA_POR_ESTADO[nuevo]
    if (!ctx || !mezcla) {
      estado = nuevo
      pasos = notasPorPaso(nuevo)
      rampa = { desde: m.tempo, hasta: m.tempo, inicio: 0 }
      return
    }
    const ahora = ctx.currentTime
    rampa = { desde: tempoEn(ahora), hasta: m.tempo, inicio: ahora }
    mezcla.filtro.frequency.setTargetAtTime(m.filtro, ahora, DESLIZ / 3)
    mezcla.seco.gain.setTargetAtTime(1 - m.reverb, ahora, DESLIZ / 3)
    mezcla.mojado.gain.setTargetAtTime(m.reverb, ahora, DESLIZ / 3)
  }

  // Silenciar baja el volumen sin frenar el loop: al volver, sigue a tiempo.
  function silenciar(silencio: boolean) {
    silenciada = silencio
    if (ctx && mezcla) mezcla.maestro.gain.setTargetAtTime(silencio ? 0 : VOLUMEN, ctx.currentTime, 0.1)
  }

  return { arrancar, cambiarEstado, silenciar }
}

// Única instancia: la música sigue sonando entre la intro y el juego.
export const musica = crearMotorMusical()
