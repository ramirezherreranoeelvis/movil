import { StyleSheet, View } from 'react-native'
import { enlaceAyuda, type PreguntaTarea } from '@/shared/agente/preguntasTarea'
import { Boton, Hoja, Letra } from '@/shared/components/Basicas'
import { C } from '@/shared/estilos/tema'

/* Cada pregunta con su botón de ayuda. */
export function CardPreguntas({ tarea, preguntas }: { tarea: string; preguntas: PreguntaTarea[] }) {
  if (!preguntas.length) return null
  return <Hoja><Letra clase="sub">Preguntas de la tarea</Letra><Letra clase="chico">Si te trabas en una, pide ayuda. El agente te enseña con ejemplos y tú la resuelves.</Letra>
    {preguntas.map((p, i) => <View key={p.texto} style={e.fila}><Letra style={{ flex: 1 }}>{i + 1}. {p.texto}</Letra><Boton a={enlaceAyuda(tarea, i + 1, p)} texto="Ayuda" etiqueta={`Ayuda de la pregunta ${i + 1}`} /></View>)}</Hoja>
}
const e = StyleSheet.create({ fila: { flexDirection: 'row', alignItems: 'center', gap: 10, borderTopWidth: 1, borderTopColor: C.linea, paddingTop: 10 } })
