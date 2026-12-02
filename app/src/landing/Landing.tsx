import { Canvas } from '@react-three/fiber'
import { CamaraLanding, Fachada } from './Fachada'

export function Landing({ entrando, onEntrar }: { entrando: boolean; onEntrar: () => void }) {
  return (
    <>
      <section className="hero">
        <Canvas camera={{ position: [0, 3, 13], fov: 50 }}>
          <color attach="background" args={['#bfe0f2']} />
          <fog attach="fog" args={['#bfe0f2', 14, 30]} />
          <ambientLight intensity={1.6} color="#fff4e0" />
          <directionalLight position={[6, 8, 6]} intensity={2.2} color="#fff0cf" />
          <Fachada onPuerta={onEntrar} />
          <CamaraLanding entrando={entrando} />
        </Canvas>
        <div className="hero-texto" style={{ opacity: entrando ? 0 : 1, transition: 'opacity .5s' }}>
          <h1>Casa de hábitos</h1>
          <p>Cada hábito tiene su habitación. Mirá cómo cambia a medida que vos cambiás.</p>
          <button className="boton" onClick={onEntrar}>Entrar</button>
        </div>
      </section>
      <section className="seccion">
        <h2>Cómo funciona</h2>
        <p>
          Elegís un hábito, cargás un número por día y la habitación lo refleja: un ambiente cargado
          que se va aclarando a medida que avanzás. Sin culpa y sin rachas que se rompen: lo que
          importa es el camino recorrido.
        </p>
        <p>(Sección de prueba para ver cómo convive el canvas con contenido HTML y scroll.)</p>
      </section>
    </>
  )
}
