export type V3 = [number, number, number]

// Un solo material para todos los objetos: la luz del mundo da las tres caras (arriba clara, derecha media, izquierda oscura).
// Caja con el origen en el centro de su base.
export const Caja = ({ p = [0, 0, 0], s, c }: { p?: V3; s: V3; c: string }) => (
  <mesh position={[p[0], p[1] + s[1] / 2, p[2]]}>
    <boxGeometry args={s} />
    <meshLambertMaterial color={c} />
  </mesh>
)

// Pirámide de base cuadrada (copa de planta): 4 lados girados para que muestre dos caras.
export const Piramide = ({ p, lado, alto, c }: { p: V3; lado: number; alto: number; c: string }) => (
  <mesh position={[p[0], p[1] + alto / 2, p[2]]} rotation={[0, Math.PI / 4, 0]}>
    <coneGeometry args={[lado / Math.SQRT2, alto, 4]} />
    <meshLambertMaterial color={c} flatShading />
  </mesh>
)
