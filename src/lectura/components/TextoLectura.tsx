import type { ReactNode } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import type { Ayuda, TextoFuente } from '@/lectura/service/lecturaTipos'
import { Boton, Fila, Hoja, Letra } from '@/shared/components/Basicas'
import { C } from '@/shared/estilos/tema'
import { datosDe } from '@/shared/lib/lecturas'

/* Marca las fechas, los números y los nombres. No cambia ninguna palabra. */
function FraseConDatos({ children }: { children: string }) {
  const trozos: ReactNode[] = []
  let desde = 0
  for (const d of datosDe(children)) { trozos.push(children.slice(desde, d.desde), <Letra key={d.desde} clase="fuerte" color={d.tipo === 'nombre' ? C.accion : C.ojo}>{d.texto}</Letra>); desde = d.desde + d.texto.length }
  return <>{trozos}{children.slice(desde)}</>
}
const Fuente = ({ texto: t }: { texto: TextoFuente }) => t.fuente ? <Letra clase="chico">Fuente: {t.fuente}</Letra> : null

interface PropsLeer { texto: TextoFuente; partes: string[][]; actual: number; terminada: boolean; alIr: (parte: number) => void; alTerminar: () => void }
/* Una parte a la vez: las demás se ven apagadas para que la vista no se pierda. */
export function LeerPorPartes({ texto, partes, actual, terminada, alIr, alTerminar }: PropsLeer) {
  return <Hoja><Letra clase="sub">{texto.titulo}</Letra>{partes.map((p, i) => i + 1 === actual
    ? <View key={i} style={e.actual}><Letra clase="chico">Parte {i + 1} de {partes.length}</Letra>{p.map((f, k) => <Letra key={k} style={{ fontSize: 18, lineHeight: 29 }}><FraseConDatos>{f}</FraseConDatos></Letra>)}
      <Fila>{i > 0 && <Boton texto="Anterior" alTocar={() => alIr(i)} />}{i + 1 < partes.length ? <Boton texto="Siguiente parte" tono="pri" alTocar={() => alIr(i + 2)} /> : <Boton texto={terminada ? 'Ya la leíste' : 'Terminé de leer'} tono="pri" inactivo={terminada} alTocar={alTerminar} />}</Fila></View>
    : <Pressable key={i} accessibilityRole="button" accessibilityLabel={`Ir a la parte ${i + 1}`} style={{ opacity: .55 }} onPress={() => alIr(i + 1)}><Letra clase="chico">Parte {i + 1}</Letra><Letra numberOfLines={2}>{p.join(' ')}</Letra></Pressable>)}<Fuente texto={texto} /></Hoja>
}
/* La lectura completa. Marca la parte o la frase que señaló el agente. */
export function PanelLectura({ texto, partes, ayuda }: { texto: TextoFuente; partes: string[][]; ayuda: Ayuda | null }) {
  const parte = ayuda?.tipo === 'parte' || ayuda?.tipo === 'cita' ? ayuda.parte : 0, cita = ayuda?.tipo === 'cita' ? ayuda.frase : ''
  /* Si el agente señaló una parte, esa va primero: en el celular la pregunta queda más cerca. */
  const orden = partes.map((p, i) => ({ p, n: i + 1 })).sort((a, b) => Number(b.n === parte) - Number(a.n === parte))
  return <Hoja><Letra clase="sub">{texto.titulo}</Letra>{orden.map(({ p, n }) => <View key={n} style={parte === n && e.actual}><Letra clase="chico">Parte {n}</Letra><Letra>{p.map((f, k) => <Letra key={k} style={cita !== '' && (cita.includes(f) || f.includes(cita)) && { backgroundColor: C.amarillo }}>{f} </Letra>)}</Letra></View>)}<Fuente texto={texto} /></Hoja>
}
const e = StyleSheet.create({ actual: { gap: 10, borderWidth: 2, borderColor: C.accion, borderRadius: 14, backgroundColor: C.claro, padding: 12 } })
