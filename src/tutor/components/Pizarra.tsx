import { Pressable, StyleSheet, Text, View } from 'react-native'
import { C } from '@/shared/estilos/tema'
import type { Celda, Guia, Parte, Pieza } from '@/tutor/service/tutorTipos'
import { Tira } from './Dibujo'

interface Props { guia: Guia; paso: number | null; alTocar: (id: string) => void }
const BotonPieza = ({ pieza: p, alTocar }: { pieza: Pieza; alTocar: (id: string) => void }) => <Pressable accessibilityRole="button" accessibilityLabel={`${p.valor}. Ver cómo se obtuvo`} hitSlop={6} onPress={() => alTocar(p.id)} style={e.pieza}><Text style={e.numero}>{p.valor}</Text></Pressable>
function DibujarParte({ parte, alTocar }: { parte: Parte; alTocar: (id: string) => void }) {
  if (typeof parte === 'string') return <Text style={e.signo}>{parte}</Text>
  if ('tira' in parte) return <View style={{ flexBasis: '100%' }}><Tira {...parte.tira} /></View>
  if ('arriba' in parte) return <View style={{ alignItems: 'center', gap: 3 }}><BotonPieza pieza={parte.arriba} alTocar={alTocar} /><View style={{ height: 3, alignSelf: 'stretch', backgroundColor: C.tinta }} /><BotonPieza pieza={parte.abajo} alTocar={alTocar} /></View>
  return <BotonPieza pieza={parte} alTocar={alTocar} />
}
/* Con un paso abierto, todo queda oscuro menos la cuenta de ese paso, y no aparece lo que todavía no toca. paso nulo: se ve todo. */
export function Pizarra({ guia, paso, alTocar }: Props) {
  const focos = paso === null ? [] : guia.pasos[paso].map(c => c.foco), vistas = new Set((paso === null ? guia.pasos : guia.pasos.slice(0, paso + 1)).flat().map(c => c.foco))
  const luz = (id: string) => paso !== null && focos.includes(id) ? e.luz : null
  return <View style={{ gap: 10 }}>{guia.filas.map(f => {
    const toda = paso === null || vistas.has(f.id), ve = (c: Celda) => toda || vistas.has(c.id), celdas = f.celdas.filter((c): c is Celda => typeof c !== 'string')
    if (!celdas.some(ve)) return null
    const filaLuz = focos.includes(f.id)
    return <View key={f.id} style={[e.fila, luz(f.id), paso !== null && !filaLuz && !celdas.some(c => focos.includes(c.id)) && { opacity: .4 }]}>{f.celdas.map((c, i) => typeof c === 'string' ? <Text key={i} style={[e.signo, paso !== null && !filaLuz && { color: '#fff' }]}>{c}</Text>
      : <View key={c.id} style={[e.celda, f.ancha && { flexBasis: '100%' }, paso !== null && !filaLuz && (luz(c.id) ?? e.sombra), !ve(c) && { opacity: 0 }]}>{c.partes.map((p, j) => <DibujarParte key={j} parte={p} alTocar={alTocar} />)}</View>)}</View>
  })}</View>
}
const e = StyleSheet.create({
  fila: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 10, borderRadius: 14, padding: 4 }, celda: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 7, borderRadius: 14, padding: 7 },
  luz: { backgroundColor: '#fff', borderWidth: 4, borderColor: C.amarillo }, sombra: { backgroundColor: 'rgba(255,255,255,.55)' }, pieza: { minWidth: 38, minHeight: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: C.claro, paddingHorizontal: 6 },
  numero: { fontSize: 21, fontWeight: '800', color: C.accion }, signo: { fontSize: 20, fontWeight: '700', color: C.tinta },
})
