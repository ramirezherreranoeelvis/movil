import { View } from 'react-native'
import { Letra } from '@/shared/components/Basicas'
import { Caja } from '@/shared/components/Piezas'
import type { Duda } from '@/tareas/service/tareasService'

/* Lo que el agente no supo responder y le llegó al docente. */
export function DudasFamilia({ dudas }: { dudas: Duda[] }) {
  if (!dudas.length) return null
  return <Caja titulo="Dudas enviadas al docente">{dudas.map(d => <View key={d.id}><Letra clase="fuerte">{d.texto}</Letra><Letra>{d.respuesta || 'Tu docente todavía no responde.'}</Letra></View>)}</Caja>
}
