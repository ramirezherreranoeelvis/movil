import type { ReactNode } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Letra } from '@/shared/components/Basicas'
import { C } from '@/shared/estilos/tema'
import type { FichaFormula, Formula, LineaDeFormula } from '@/tutor/service/tutorTipos'
import { Lectura, Texto } from './Texto'

const esLetra = (t: string) => /[a-zA-ZÀ-ÿ]/.test(t) && t !== 'de' && t !== 'es mayor que'
/* Una columna con palabras necesita más ancho que una con un número o un signo. */
const peso = (f: FichaFormula) => Math.max(...`${f.letra}/${f.numero ?? ''}`.split('/').map(t => t.length)) > 7 ? 3 : 1
/* Tres filas con el mismo ancho por columna: la fórmula, el problema tal como aparece y la adaptación con sus números. */
function Linea({ fichas, junto }: LineaDeFormula) {
  const pesos = fichas.map(peso), desde = (i: number) => junto!.slice(0, i).reduce((s, [, n]) => s + n, 0), chica = fichas.length > 7 ? { fontSize: 14 } : null, signo = (t: string) => <Text style={[e.signo, chica]}>{t}</Text>
  const fila = (nombre: string, celdas: ReactNode, estilo?: object) => <View style={{ gap: 2 }}><Letra clase="chico">{nombre}</Letra><View style={[e.fila, estilo]}>{celdas}</View></View>
  return <View style={{ gap: 8 }}>{fila('Fórmula', fichas.map((f, i) => <View key={i} style={[e.celda, { flex: pesos[i] }]}>{esLetra(f.letra) ? <Texto estilo={[e.letra, chica]}>{f.letra}</Texto> : signo(f.letra)}</View>))}
    {junto && fila('Mi problema', junto.map(([t, n], i) => <View key={i} style={[e.celda, { flex: pesos.slice(desde(i), desde(i) + n).reduce((s, p) => s + p, 0) }, n > 1 && e.llave]}><Text style={[e.signo, chica]}>{t}</Text></View>))}
    {fichas.some(f => f.numero !== undefined) && fila('Adaptación', fichas.map((f, i) => <View key={i} style={[e.celda, { flex: pesos[i] }]}>{f.numero !== undefined ? <Texto estilo={[e.mio, chica]}>{f.numero}</Texto> : signo(f.letra)}</View>), { backgroundColor: C.claro, borderRadius: 10 })}</View>
}
const Claves = ({ claves }: Pick<Formula, 'claves'>) => <View>{claves.map(([k, v]) => <Letra key={k} clase="chico"><Letra clase="fuerte" color={C.accion}>{k}</Letra>: {v}</Letra>)}</View>

export function FormulaCompleta({ formula: f }: { formula: Formula }) {
  return <><View style={e.cuadro}><Letra clase="fuerte">Voy a usar esta fórmula</Letra>{f.lineas.map((l, i) => <Linea key={i} {...l} />)}<Claves claves={f.claves} /></View><Lectura>{f.porque}</Lectura></>
}
export function FormulaCorta({ titulo, lineas }: { titulo: string; lineas: LineaDeFormula[] }) {
  return <View style={e.cuadro}><Letra clase="fuerte">{titulo}</Letra>{lineas.map((l, i) => <Linea key={i} {...l} />)}</View>
}
/* Solo las letras: el alumno pone sus propios números. */
export function FormulaALaVista({ formula: f }: { formula: Formula }) {
  const letras = [...f.lineas, ...f.despeje].map(l => l.fichas.map(({ letra }) => ({ letra })))
  return <><Letra clase="sub">Tu fórmula</Letra><View style={e.cuadro}>{letras.map((fichas, i) => <Linea key={i} fichas={fichas} />)}<Claves claves={f.claves} /></View><Letra clase="chico">Reemplaza cada letra por el número de tu ejercicio.</Letra></>
}
export const MismaCosa = ({ n }: { n: number }) => <View style={e.misma}><Text style={e.mio}>{n}x</Text><Letra clase="chico">es lo mismo que</Letra><Text style={e.mio}>{n} × x</Text></View>
const e = StyleSheet.create({
  cuadro: { gap: 10, borderWidth: 2, borderColor: C.accion, borderRadius: 14, padding: 12, backgroundColor: '#fff' }, fila: { flexDirection: 'row', alignItems: 'center', paddingVertical: 3 }, celda: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  letra: { fontSize: 18, fontWeight: '800', color: C.accion, textAlign: 'center' }, mio: { fontSize: 18, fontWeight: '800', color: C.rojo, textAlign: 'center' }, signo: { fontSize: 17, fontWeight: '600', color: C.tinta, textAlign: 'center' },
  llave: { borderBottomWidth: 2, borderBottomColor: C.accion }, misma: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: C.claro, borderRadius: 12, padding: 10 },
})
