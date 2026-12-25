import type { ReactNode } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { ESTADOS_TAREA, NOTAS } from '@/shared/constantes'
import type { EstadoTarea, Nota, Persona } from '@/shared/tipos'
import { C, colorDe, TONOS } from '../estilos/tema'
import { Boton, Enlace, Fila, Hoja, Letra } from './Basicas'
import { ir, regresar, seAbre } from '../lib/navegar'
import { CaraAgente, Dibujo } from './Dibujos'
import { Selector } from './Selector'

/* Las mismas piezas de la web, con los mismos nombres. */
export function Etiqueta({ tono = '', children }: { tono?: string; children: string }) {
  const { fondo, letra } = TONOS[tono] ?? TONOS['']
  return <Text style={[e.etiqueta, { backgroundColor: fondo, color: letra }]}>{children}</Text>
}
export function EstadoDeTarea({ estado }: { estado: EstadoTarea }) {
  const [texto, tono] = ESTADOS_TAREA[estado]
  return <Etiqueta tono={tono}>{texto}</Etiqueta>
}
export const LetraNota = ({ nota }: { nota: Nota | null }) => nota && <Text accessibilityLabel={`Nota ${nota}`} style={e.nota}>{nota}</Text>
export const Vacio = ({ children }: { children: ReactNode }) => <Letra color={C.suave}>{children}</Letra>
export function Caja({ titulo, children }: { titulo: string; children: ReactNode }) {
  return <Hoja><Letra clase="sub">{titulo}</Letra>{children}</Hoja>
}

export interface Volver { a: string; texto: string }
export function Cabecera({ titulo, sub, children }: { titulo: string; sub?: string; children?: ReactNode }) {
  return <View style={{ gap: 8 }}><View><Letra clase="titulo">{titulo}</Letra>{sub && <Letra color={C.suave}>{sub}</Letra>}</View>{children}</View>
}
export function CabeceraCurso({ curso, titulo, sub, volver, children }: { curso: string; titulo: string; sub: string; volver: Volver; children?: ReactNode }) {
  return <View><Enlace alTocar={() => regresar(volver.a)} texto={`← ${volver.texto}`} /><View style={[e.deCurso, { backgroundColor: colorDe(curso) }]}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><View style={{ flex: 1, gap: 4 }}><Letra clase="titulo" color="#fff" style={{ fontSize: 23, lineHeight: 29 }}>{titulo}</Letra><Letra color="#fff">{sub}</Letra></View><Dibujo curso={curso} ancho={66} /></View>{children && <Fila>{children}</Fila>}</View></View>
}
export function Heroe({ titulo, dia, mensaje, boton, children }: { titulo: string; dia: string; mensaje: string; boton?: Volver | null; children?: ReactNode }) {
  return <View style={e.heroe}><View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}><View style={{ flex: 1 }}><Letra color="#dbe5fb">{dia}</Letra><Letra clase="titulo" color="#fff">{titulo}</Letra></View><CaraAgente ancho={78} /></View>
    <Letra color="#fff">{mensaje}</Letra>{boton && (seAbre(boton.a) ? <Boton tono="ama" a={boton.a} texto={boton.texto} /> : <Letra color="#dbe5fb">{boton.texto}: se hace desde la web.</Letra>)}{children}</View>
}

export interface FilaBarra { id: string; nombre: string; curso?: string; enlace?: string; valor: string; parte: number }
export function Barras({ filas }: { filas: FilaBarra[] }) {
  if (!filas.length) return <Vacio>Todavía no hay datos.</Vacio>
  return <View style={{ gap: 12 }}>{filas.map(f => <Pressable key={f.id} disabled={!f.enlace} accessibilityRole={f.enlace ? 'link' : undefined} accessibilityLabel={`${f.nombre}: ${f.valor}`} style={{ gap: 5 }} onPress={() => { if (f.enlace) ir(f.enlace) }}>
    <View style={e.barraCab}><Letra style={{ flex: 1 }}>{f.nombre}</Letra><Letra clase="fuerte">{f.valor}</Letra></View><View style={e.riel}><View style={{ height: 12, borderRadius: 6, width: `${Math.round(f.parte * 100)}%`, backgroundColor: f.curso ? colorDe(f.curso) : C.accion }} /></View></Pressable>)}</View>
}
export function ElegirHijo({ hijos, elegido, alElegir }: { hijos: Persona[]; elegido: string; alElegir: (id: string) => void }) {
  return hijos.length < 2 ? null : <Selector nombre="Hijo o hija" opciones={hijos.map(h => ({ valor: h.id, texto: h.nombre }))} elegido={elegido} alElegir={alElegir} />
}
export function ElegirNota({ alumno, nota, alCambiar }: { alumno: string; nota: Nota | null; alCambiar: (nota: Nota | null) => void }) {
  return <Selector nombre={`Nota de ${alumno}`} opciones={[...NOTAS.map(n => ({ valor: n as Nota | '', texto: n as string })), { valor: '' as const, texto: 'Sin nota' }]} elegido={nota ?? ''} alElegir={v => alCambiar(v || null)} />
}
const e = StyleSheet.create({
  etiqueta: { alignSelf: 'flex-start', overflow: 'hidden', borderRadius: 10, paddingHorizontal: 9, paddingVertical: 3, fontSize: 14, fontWeight: '700' },
  nota: { minWidth: 38, textAlign: 'center', overflow: 'hidden', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, fontSize: 16, fontWeight: '800', backgroundColor: C.accion, color: '#fff' },
  deCurso: { borderRadius: 18, padding: 16, gap: 12 }, heroe: { backgroundColor: C.accion, borderRadius: 18, borderBottomWidth: 5, borderBottomColor: C.rojo, padding: 18, gap: 12 },
  barraCab: { flexDirection: 'row', alignItems: 'center', gap: 8 }, riel: { height: 12, borderRadius: 6, backgroundColor: C.claro, overflow: 'hidden' },
})
