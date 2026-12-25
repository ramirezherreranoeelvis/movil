import type { ReactElement } from 'react'
import { StyleSheet, View } from 'react-native'
import Svg, { Circle, G, Path, Rect, Text as Rotulo } from 'react-native-svg'
import { Letra } from '@/shared/components/Basicas'
import { C } from '@/shared/estilos/tema'
import { color } from '@/tutor/service/coloresService'
import type { Datos, Fraccion as F, Vista } from '@/tutor/service/tutorTipos'
import { Fraccion } from './Texto'

/* Las formas de dibujar una misma idea. Son las mismas de la web. */
const veces = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i))

export function Tira({ n, d, total = 0 }: F & { total?: number }) {
  return <View accessible accessibilityLabel={`Tira de ${d} partes, ${n} pintadas`} style={e.tira}>{veces(d, i => <View key={i} style={[e.parte, i > 0 && e.corte, i < n && { backgroundColor: color(d) }]}>{total > 0 && <Letra clase="fuerte" color={i < n ? '#fff' : C.tinta}>{total / d}</Letra>}</View>)}</View>
}
const Barras = ({ items, total }: Datos) => <View style={{ gap: 12 }}>{items.map(({ n, d }, i) => <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><Fraccion texto={`${n}/${d}`} /><View style={{ flex: 1 }}><Tira n={n} d={d} total={total} /></View></View>)}</View>

const Circulos = ({ items }: Datos) => <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 20 }}>{items.map(({ n, d }, k) => {
  const p = (i: number) => { const a = i / d * 2 * Math.PI - Math.PI / 2; return `${100 + 90 * Math.cos(a)} ${100 + 90 * Math.sin(a)}` }
  return <View key={k} style={{ alignItems: 'center', gap: 8 }}><Svg width={130} height={130} viewBox="0 0 200 200">{d === 1 ? <Circle cx="100" cy="100" r="90" fill={n ? color(d) : '#fff'} stroke={C.tinta} strokeWidth="3" /> : veces(d, i => <Path key={i} d={`M100 100L${p(i)}A90 90 0 0 1 ${p(i + 1)}Z`} fill={i < n ? color(d) : '#fff'} stroke={C.tinta} strokeWidth="3" />)}</Svg><Fraccion texto={`${n}/${d}`} /></View>
})}</View>

const Rectas = ({ items, total }: Datos) => <View>{items.map(({ n, d }, k) => {
  const x = (i: number) => 30 + i / d * 360, rotulo = (i: number) => total ? total / d * i : i === 0 ? '0' : i === d ? '1' : i === n ? `${n}/${d}` : ''
  return <View key={k} accessible accessibilityLabel={`Recta con ${n} saltos de ${d}`} style={{ width: '100%', aspectRatio: 420 / 118 }}><Svg width="100%" height="100%" viewBox="0 0 420 118">
    {veces(n, i => <Path key={i} stroke={color(d)} strokeWidth="5" fill="none" d={`M${x(i)} 72Q${(x(i) + x(i + 1)) / 2} ${72 - Math.min(100, 360 / d)} ${x(i + 1)} 72`} />)}
    <Path d="M20 74H400" stroke={C.tinta} strokeWidth="4" strokeLinecap="round" />{veces(d + 1, i => <G key={i}><Path d={`M${x(i)} 64V84`} stroke={C.tinta} strokeWidth="3" /><Rotulo x={x(i)} y="107" textAnchor="middle" fontSize="19" fontWeight="700" fill={C.tinta}>{String(rotulo(i))}</Rotulo></G>)}
    <Circle cx={x(n)} cy="74" r="8" fill={color(d)} stroke="#fff" strokeWidth="2" /></Svg></View>
})}</View>

const Grupos = ({ items: [{ n, d }], total }: Datos) => <View accessible accessibilityLabel={`${total} fichas en ${d} grupos. Tomo ${n}.`} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{veces(d, g => <View key={g} style={[e.grupo, g < n && { borderColor: color(d), borderStyle: 'solid', borderWidth: 3 }]}>{veces(total / d, i => <View key={i} style={[e.ficha, { backgroundColor: g < n ? color(d) : C.linea }]} />)}</View>)}</View>

function Balanza({ a, b, c }: Datos) {
  const fichas = (x: number, y: number, n: number) => veces(n, i => <Circle key={`${x}-${i}`} cx={x + i % 10 * 15} cy={y - Math.floor(i / 10) * 15} r="6" fill={C.suave} />)
  return <View accessible accessibilityLabel={`Balanza: ${a} cajas x y ${b} fichas pesan lo mismo que ${c} fichas`} style={{ width: '100%', aspectRatio: 420 / 200 }}><Svg width="100%" height="100%" viewBox="0 0 420 200">
    {veces(a, i => <G key={i}><Rect x={28 + i * 39} y="96" width="35" height="35" rx="6" fill={C.accion} /><Rotulo x={45.5 + i * 39} y="120" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff">x</Rotulo></G>)}{fichas(36, 84, b)}{fichas(242, 124, c)}
    <Path d="M18 135H192M228 135H402" stroke={C.tinta} strokeWidth="7" strokeLinecap="round" /><Path d="M105 137V152H315V137M210 152V186M165 188H255" stroke={C.tinta} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" /></Svg></View>
}
const Modelo = ({ a, b, c, x }: Datos) => <View accessible accessibilityLabel={`${a} partes x y ${b} miden lo mismo que ${c}`} style={{ gap: 4 }}><View style={e.tira}>{veces(a, i => <View key={i} style={[e.parte, i > 0 && e.corte, { flex: x, backgroundColor: C.accion }]}><Letra clase="fuerte" color="#fff">x</Letra></View>)}<View style={[e.parte, e.corte, { flex: b, backgroundColor: C.amarillo }]}><Letra clase="fuerte">{b}</Letra></View></View>
  <View style={e.tira}><View style={[e.parte, { backgroundColor: C.claro }]}><Letra clase="fuerte">{c}</Letra></View></View></View>

const PIEZAS: Record<Vista, (d: Datos) => ReactElement> = { barra: Barras, circulo: Circulos, recta: Rectas, grupos: Grupos, balanza: Balanza, modelo: Modelo }
export function Dibujo({ vista, datos }: { vista: Vista; datos: Datos }) {
  const Pieza = PIEZAS[vista]
  return <Pieza {...datos} />
}
const e = StyleSheet.create({
  tira: { flexDirection: 'row', height: 50, borderWidth: 3, borderColor: C.tinta, borderRadius: 10, overflow: 'hidden', backgroundColor: '#fff' }, parte: { flex: 1, alignItems: 'center', justifyContent: 'center' }, corte: { borderLeftWidth: 2, borderLeftColor: C.tinta },
  grupo: { flexGrow: 1, minWidth: 74, flexDirection: 'row', flexWrap: 'wrap', gap: 5, padding: 8, borderWidth: 2, borderStyle: 'dashed', borderColor: C.linea, borderRadius: 12 }, ficha: { width: 15, height: 15, borderRadius: 8 },
})
