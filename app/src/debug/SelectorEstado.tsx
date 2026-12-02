import { useEffect } from 'react'
import { useControls } from 'leva'
import type { Estado } from '../habitacion/tipos'

export function useAjustes() {
  return useControls('Ajustes', {
    velocidad: { value: 2.5, min: 0.5, max: 8, label: 'transición' },
    caminata: { value: 3, min: 1, max: 8, label: 'm/s' },
    brillo: { value: 1, min: 0.3, max: 3, label: 'luz ×' },
  })
}

export function SelectorEstado({ estado, onEstado, onSalir }: {
  estado: Estado
  onEstado: (e: Estado) => void
  onSalir: () => void
}) {
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === '1' || e.key === '2' || e.key === '3') onEstado(Number(e.key) as Estado)
      if (e.code === 'KeyL') onSalir()
    }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [onEstado, onSalir])

  return (
    <div className="hud" style={{ top: 12, left: 12 }}>
      Estado:{' '}
      {([1, 2, 3] as const).map((n) => (
        <button key={n} className={n === estado ? 'on' : ''} onClick={() => onEstado(n)}>{n}</button>
      ))}
      <button onClick={onSalir}>← Landing (L)</button>
      <div style={{ marginTop: 6, opacity: 0.8 }}>Click: mirar · WASD: caminar · Esc: soltar mouse · 1/2/3: estado</div>
    </div>
  )
}
