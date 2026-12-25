import { View } from 'react-native'
import type { Ayuda, EstadoLectura } from '@/lectura/service/lecturaTipos'
import { Boton, Hoja, Letra } from '@/shared/components/Basicas'
import { C } from '@/shared/estilos/tema'

export const Cita = ({ texto, origen = '' }: { texto: string; origen?: string }) => <View style={{ borderLeftWidth: 4, borderLeftColor: C.accion, paddingLeft: 12 }}><Letra>{texto}</Letra>{origen !== '' && <Letra clase="chico">{origen}</Letra>}</View>
/* La pista del docente, o las frases de la lectura que hablan de lo que preguntó el alumno. */
export function AyudaLectura({ ayuda: a, alDerivar, alCerrar }: { ayuda: Ayuda | null; alDerivar?: () => void; alCerrar: () => void }) {
  if (a?.tipo === 'pista') return <Hoja style={{ backgroundColor: C.ojoF }}><Letra clase="sub">Pista</Letra><Letra>{a.texto}</Letra></Hoja>
  if (a?.tipo !== 'encontre') return null
  return <Hoja><Letra clase="sub">Preguntaste: {a.duda}</Letra>{a.explicacion && <Letra>{a.explicacion}</Letra>}{a.frases.map(f => <Cita key={f.frase} texto={`«${f.frase}»`} origen={f.origen ?? `Parte ${f.parte} de la lectura`} />)}<Boton texto="Entendido" alTocar={alCerrar} />{alDerivar && <Boton texto="No es lo que buscaba, preguntar a mi docente" alTocar={alDerivar} />}</Hoja>
}
/* Al terminar, cada pregunta fallada muestra la frase de la lectura que la responde. */
export function ResultadoLectura({ estado: { lista, config }, alVolver, alRepetir }: { estado: EstadoLectura; alVolver: () => void; alRepetir: () => void }) {
  const marcadas = lista.filter(x => x.ok !== null)
  return <Hoja><Letra clase="sub">{marcadas.length ? `Respondiste bien ${marcadas.filter(x => x.ok).length} de ${marcadas.length}` : 'Terminaste las preguntas'}</Letra>{lista.map((x, i) => { const p = config.evaluar.find(q => q.enunciado === x.texto)
    return <View key={i} style={{ gap: 6, borderTopWidth: 1, borderTopColor: C.linea, paddingTop: 10 }}><Letra>{x.texto}</Letra><Letra clase="fuerte" color={x.ok === null ? C.accion : x.ok ? C.bien : C.mal}>{x.ok === null ? 'La califica tu docente' : x.ok ? x.intentos > 1 ? 'Bien, al segundo intento' : 'Bien' : 'Por repasar'}</Letra>{x.ok === null ? <Cita texto={x.respuesta ?? ''} /> : !x.ok && p && <Cita texto={`La lectura dice: «${p.cita}»`} />}</View> })}
    <Letra clase="chico">Tu docente puede ver este resultado.</Letra><Boton texto="Volver a la tarea" tono="pri" alTocar={alVolver} /><Boton texto="Responder otra vez" alTocar={alRepetir} /></Hoja>
}
