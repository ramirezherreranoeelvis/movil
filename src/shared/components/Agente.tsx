import { useState, type ReactNode } from 'react'
import { Pressable, StyleSheet, TextInput, View } from 'react-native'
import Svg, { Circle, Path, Rect } from 'react-native-svg'
import type { EstadoEtapa } from '@/shared/tipos'
import { C, TONOS } from '../estilos/tema'
import { Boton, Fila, Letra } from './Basicas'

/* Las piezas que comparten los tutoriales de Matemática y de lectura. */
export const BUSCANDO = 'Déjame buscarlo en tus documentos…'
export type Tono = '' | 'bien' | 'ojo'
const BOCA: Record<Tono, string> = { bien: 'M34 50q9 11 18 0', ojo: 'M36 53h14', '': 'M36 51q7 5 14 0' }
export function Agente({ mensaje, tono }: { mensaje: string; tono: Tono }) {
  return <View style={e.agente}><Svg width={58} height={58} viewBox="0 0 86 86"><Rect x="13" y="8" width="60" height="22" rx="5" fill={C.amarillo} /><Rect x="13" y="30" width="60" height="32" rx="5" fill={C.accion} /><Rect x="13" y="62" width="28" height="16" rx="5" fill={C.rojo} /><Rect x="45" y="62" width="28" height="16" rx="5" fill={C.rojo} />
    <Circle cx="33" cy="41" r="4.5" fill="#fff" /><Circle cx="53" cy="41" r="4.5" fill="#fff" /><Path d={BOCA[tono]} stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" /></Svg>
    <View accessibilityLiveRegion="polite" style={[e.globo, tono !== '' && { backgroundColor: TONOS[tono].fondo, borderColor: TONOS[tono].letra }]}><Letra>{mensaje}</Letra></View></View>
}
export function Preguntar({ ejemplo, inerte = false, children, alPreguntar }: { ejemplo: string; inerte?: boolean; children?: ReactNode; alPreguntar: (t: string) => void }) {
  const [duda, setDuda] = useState('')
  const enviar = () => { const t = duda.trim(); if (t) { alPreguntar(t); setDuda('') } }
  return <View style={{ gap: 10 }}><TextInput accessibilityLabel="Escribe tu duda" value={duda} onChangeText={setDuda} maxLength={140} editable={!inerte} returnKeyType="send" onSubmitEditing={enviar} placeholder={`Escribe tu duda: ${ejemplo}`} placeholderTextColor={C.suave} style={e.duda} />
    <Fila><Boton texto="Preguntar" inactivo={inerte} alTocar={enviar} />{children}</Fila></View>
}
/* Los cuatro pasos. En el celular solo se lee el nombre de la etapa abierta. */
export function BarraEtapas({ nombres, etapa, etapas, alElegir }: { nombres: string[]; etapa: number; etapas: EstadoEtapa[]; alElegir: (k: number) => void }) {
  return <View style={{ gap: 6 }}><View style={{ flexDirection: 'row', gap: 8 }}>{nombres.map((n, i) => { const si = i + 1 === etapa, hecho = etapas[i] === 'hecho'
    return <Pressable key={n} accessibilityRole="tab" accessibilityState={{ selected: si }} accessibilityLabel={`${n}${hecho ? ', hecho' : etapas[i] ? ', saltado' : ''}`} onPress={() => alElegir(i + 1)} style={[e.etapa, hecho && { backgroundColor: C.bienF, borderColor: C.bien }, si && { backgroundColor: C.accion, borderColor: C.accion }]}><Letra clase="fuerte" color={si ? '#fff' : hecho ? C.bien : C.tinta}>{hecho ? '✓' : i + 1}</Letra></Pressable> })}</View>
    <Letra clase="fuerte">Etapa {etapa}: {nombres[etapa - 1]}</Letra></View>
}
/* Lo que se puede hacer al terminar una de las tres primeras etapas. */
export function PieEtapa({ nombres, etapa, hecho, otro = 'Otro más', alOtro, alElegir }: { nombres: string[]; etapa: number; hecho: boolean; otro?: string; alOtro?: () => void; alElegir: (k: number) => void }) {
  if (etapa === 4) return null
  return <View style={{ gap: 10 }}>{alOtro && <Boton texto={otro} alTocar={alOtro} />}<Boton tono={hecho ? 'pri' : 'normal'} texto={`${hecho ? 'Siguiente' : 'Saltar a'}: ${nombres[etapa].toLowerCase()}`} alTocar={() => alElegir(etapa + 1)} /></View>
}
const e = StyleSheet.create({
  agente: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 }, globo: { flex: 1, backgroundColor: '#fff', borderWidth: 2, borderColor: C.linea, borderRadius: 16, borderTopLeftRadius: 4, padding: 13 },
  duda: { minHeight: 50, borderWidth: 2, borderColor: C.linea, borderRadius: 14, paddingHorizontal: 14, fontSize: 16, color: C.tinta, backgroundColor: '#fff' }, etapa: { flex: 1, minHeight: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 14, borderWidth: 2, borderColor: C.linea, backgroundColor: '#fff' },
})
