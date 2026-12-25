import { Pressable, StyleSheet, View } from 'react-native'
import type { Ayuda, ClaseHoy, FilaPanel } from '@/panel/service/panelService'
import { Letra } from '@/shared/components/Basicas'
import { ir } from '@/shared/lib/navegar'
import { Dibujo } from '@/shared/components/Dibujos'
import { EstadoDeTarea, Etiqueta, LetraNota, Vacio } from '@/shared/components/Piezas'
import { C, colorDe } from '@/shared/estilos/tema'
import { horas } from '@/shared/lib/fechas'

export function FilasPanel({ filas, vacio }: { filas: FilaPanel[]; vacio: string }) {
  if (!filas.length) return <Vacio>{vacio}</Vacio>
  return <View style={{ gap: 8 }}>{filas.map(f => <Pressable key={f.id} accessibilityRole="link" style={e.fila} onPress={() => ir(f.enlace)}><View style={[e.ficha, { backgroundColor: colorDe(f.curso) }]}><Dibujo curso={f.curso} ancho={40} /></View><View style={{ flex: 1, gap: 3 }}><Letra clase="fuerte">{f.titulo}</Letra><Letra clase="chico">{f.detalle}</Letra>
    {f.estado && <EstadoDeTarea estado={f.estado} />}{f.cuenta && <Etiqueta tono="ojo">{f.cuenta}</Etiqueta>}</View>{f.nota && <LetraNota nota={f.nota} />}</Pressable>)}</View>
}
export function ClasesHoy({ clases }: { clases: ClaseHoy[] }) {
  if (!clases.length) return <Vacio>No hay clases.</Vacio>
  return <View style={{ gap: 8 }}>{clases.map(c => <Pressable key={c.id} accessibilityRole="link" style={[e.fila, { borderLeftWidth: 6, borderLeftColor: colorDe(c.curso) }]} onPress={() => ir(c.enlace)}><Letra clase="chico">{horas(c.inicio, c.fin)}</Letra><Letra clase="fuerte" style={{ flex: 1 }}>{c.texto}</Letra></Pressable>)}</View>
}
export function ListaAyuda({ alumnos }: { alumnos: Ayuda[] }) {
  if (!alumnos.length) return <Vacio>Nadie por ahora.</Vacio>
  return <View style={{ gap: 8 }}>{alumnos.map(a => <Pressable key={a.id} accessibilityRole="link" style={e.fila} onPress={() => ir(a.enlace)}><View style={{ flex: 1 }}><Letra clase="fuerte">{a.nombre}</Letra><Letra clase="chico">{a.detalle}</Letra></View></Pressable>)}</View>
}
const e = StyleSheet.create({ fila: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, borderWidth: 1, borderColor: C.linea, borderRadius: 14, padding: 10 }, ficha: { borderRadius: 12, padding: 5 } })
