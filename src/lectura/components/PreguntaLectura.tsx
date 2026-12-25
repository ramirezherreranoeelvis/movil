import { useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { Boton, Hoja, Letra } from '@/shared/components/Basicas'
import { Campo } from '@/shared/components/Campo'
import { C } from '@/shared/estilos/tema'
import type { Pregunta } from '@/shared/tipos'

/* El alumno escribe con sus palabras. Al enviarla solo se guarda: la califica el docente. */
export function PreguntaAbierta({ pregunta: p, resuelto, maximo, alEscribir, alSiguiente }: { pregunta: Pregunta; resuelto: boolean; maximo: number; alEscribir: (texto: string) => void; alSiguiente: () => void }) {
  const [texto, setTexto] = useState('')
  return <Hoja><Letra clase="fuerte">{p.enunciado}</Letra><Campo titulo="Tu respuesta" value={texto} onChangeText={setTexto} editable={!resuelto} multiline maxLength={maximo} placeholder="Escribe aquí tu respuesta" /><Boton tono="pri" texto={resuelto ? 'Siguiente' : 'Enviar a mi docente'} inactivo={!resuelto && !texto.trim()} alTocar={() => resuelto ? alSiguiente() : alEscribir(texto)} /></Hoja>
}
interface Props { pregunta: Pregunta; orden: number[]; resuelto: boolean; acerto: boolean; alResponder: (opcion: number) => void; alSiguiente: () => void }
export function PreguntaLectura({ pregunta: p, orden, resuelto, acerto, alResponder, alSiguiente }: Props) {
  const [elegida, setElegida] = useState<number | null>(null)
  return <Hoja style={acerto && { borderColor: C.bien, borderWidth: 2 }}><Letra clase="fuerte">{p.enunciado}</Letra><View style={{ gap: 8 }}>{orden.map(i => <Pressable key={i} accessibilityRole="radio" accessibilityState={{ checked: i === elegida, disabled: resuelto }} disabled={resuelto} style={[e.opcion, i === elegida && e.elegida]} onPress={() => setElegida(i)}><Letra>{p.opciones[i]}</Letra></Pressable>)}</View>
    <Boton tono="pri" texto={resuelto ? 'Siguiente' : 'Comprobar'} inactivo={!resuelto && elegida === null} alTocar={() => { if (resuelto) alSiguiente(); else if (elegida !== null) alResponder(elegida) }} /></Hoja>
}
const e = StyleSheet.create({ opcion: { minHeight: 50, justifyContent: 'center', borderWidth: 2, borderColor: C.linea, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 }, elegida: { borderColor: C.accion, backgroundColor: C.claro } })
