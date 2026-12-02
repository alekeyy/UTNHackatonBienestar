export function Entrada({ onIngresar }: { onIngresar: () => void }) {
  return (
    <main className="entrada">
      <h1>Bene Stare</h1>
      <button className="boton" onClick={onIngresar}>Ingresar</button>
    </main>
  )
}
