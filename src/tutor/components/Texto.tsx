import { StyleSheet, Text, View, type StyleProp, type TextStyle } from 'react-native'
import { C } from '@/shared/estilos/tema'
import { resaltar, separar, type Trozo } from '@/tutor/service/lecturaService'

const BASE: TextStyle = { fontSize: 16.5, lineHeight: 26, color: C.tinta }
/* Una fracción dibujada: un número sobre otro. */
export function Fraccion({ texto, estilo }: { texto: string; estilo?: StyleProp<TextStyle> }) {
  const [n, d] = texto.split('/')
  return <View accessible accessibilityLabel={`${n} sobre ${d}`} style={{ alignItems: 'center' }}><Text style={[BASE, e.numero, estilo]}>{n}</Text><View style={{ height: 2, alignSelf: 'stretch', minWidth: 18, backgroundColor: C.tinta }} /><Text style={[BASE, e.numero, estilo]}>{d}</Text></View>
}
const MARCA: Record<Trozo['tipo'], TextStyle> = { texto: {}, fraccion: {}, accion: { backgroundColor: C.amarillo, fontWeight: '700' }, num: { color: C.accion, fontWeight: '700' }, idea: { fontWeight: '700', textDecorationLine: 'underline' } }
/* Con fracciones, cada palabra es una pieza que puede bajar a la línea siguiente. Sin ellas, es un texto normal. */
function Frase({ trozos, estilo }: { trozos: Trozo[]; estilo?: StyleProp<TextStyle> }) {
  if (!trozos.some(t => t.tipo === 'fraccion')) return <Text style={[BASE, estilo]}>{trozos.map((t, i) => <Text key={i} style={MARCA[t.tipo]}>{t.texto}</Text>)}</Text>
  return <View style={e.frase}>{trozos.flatMap((t, i) => t.tipo === 'fraccion'
    ? [<View key={i} style={{ flexDirection: 'row', alignItems: 'center' }}><Fraccion texto={t.texto} estilo={estilo} />{t.cola && <Text style={[BASE, estilo]}>{t.cola}</Text>}</View>]
    : t.texto.split(/\s+/).filter(Boolean).map((p, k) => <Text key={`${i}-${k}`} style={[BASE, MARCA[t.tipo], estilo]}>{p}</Text>))}</View>
}
/* Texto con sus fracciones dibujadas, sin resaltar nada. */
export function Texto({ children, estilo }: { children: string | number; estilo?: StyleProp<TextStyle> }) {
  return <Frase trozos={separar(String(children))} estilo={estilo} />
}
/* Texto con ayuda de lectura: una oración por línea, con la acción, los números y la idea clave marcados. */
export function Lectura({ children }: { children: string }) {
  return <View style={{ gap: 6 }}>{resaltar(children).map((frase, i) => <Frase key={i} trozos={frase} />)}</View>
}
const e = StyleSheet.create({ numero: { fontWeight: '700', lineHeight: 21, paddingHorizontal: 3, textAlign: 'center' }, frase: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 5, rowGap: 4 } })
