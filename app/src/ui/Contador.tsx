import { useEffect, useId, useRef } from 'react'
import type { PointerEvent } from 'react'

// Selector de número: se toca − o + (mantener apretado repite) y también se puede escribir.
export function Contador({ etiqueta, unidad, valor, min, max, paso, onCambio }: {
  etiqueta: string; unidad: string; valor: number; min: number; max: number; paso: number; onCambio: (v: number) => void
}) {
  const id = useId()
  const poner = (v: number) => onCambio(Math.min(max, Math.max(min, Math.round(v * 10) / 10)))
  const sumar = useRef<(d: number) => void>(() => {})
  useEffect(() => { sumar.current = (d) => poner(valor + d) }) // la repetición lee siempre el valor actual

  const timer = useRef(0)
  const parar = () => { clearInterval(timer.current); clearTimeout(timer.current) }
  useEffect(() => parar, [])
  const apretar = (d: number) => (e: PointerEvent) => {
    if (e.button !== 0) return
    sumar.current(d)
    parar()
    timer.current = window.setTimeout(() => { timer.current = window.setInterval(() => sumar.current(d), 90) }, 400)
    window.addEventListener('pointerup', parar, { once: true })
    window.addEventListener('pointercancel', parar, { once: true })
  }
  const boton = (texto: string, nombre: string, d: number, tope: boolean) => (
    <button type="button" aria-label={`${nombre}: ${etiqueta}`} disabled={tope} onPointerDown={apretar(d)}
      onClick={(e) => { if (e.detail === 0) sumar.current(d) /* teclado */ }}>{texto}</button>
  )

  return (
    <div className="contador">
      <label htmlFor={id}>{etiqueta}</label>
      <div>
        {boton('−', 'Menos', -paso, valor <= min)}
        <input id={id} type="number" inputMode="decimal" min={min} max={max} step={paso} value={valor}
          onChange={(e) => poner(Number.isNaN(e.target.valueAsNumber) ? min : e.target.valueAsNumber)} />
        {boton('+', 'Más', paso, valor >= max)}
        <span>{unidad}</span>
      </div>
    </div>
  )
}
