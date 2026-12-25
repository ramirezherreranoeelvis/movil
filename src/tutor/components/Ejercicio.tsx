import { useRef, useState, type ComponentRef } from 'react'
import { Pressable, StyleSheet, TextInput, View } from 'react-native'
import { Boton, Hoja, Letra } from '@/shared/components/Basicas'
import { C } from '@/shared/estilos/tema'
import { color } from '@/tutor/service/coloresService'
import type { Practica, Respuesta } from '@/tutor/service/tutorTipos'
import { Texto } from './Texto'

interface PropsEntrada { bloqueado: boolean; alCambiar: (r: Respuesta | null) => void; alAceptar: () => void }

function Pintar({ partes, bloqueado, alCambiar }: PropsEntrada & { partes: number }) {
  const [pintadas, setPintadas] = useState<number[]>([])
  const tocar = (i: number) => { const n = pintadas.includes(i) ? pintadas.filter(x => x !== i) : [...pintadas, i]; setPintadas(n); alCambiar(n.length || null) }
  return <View style={e.tira}>{Array.from({ length: partes }, (_, i) => <Pressable key={i} accessibilityRole="checkbox" accessibilityState={{ checked: pintadas.includes(i), disabled: bloqueado }} accessibilityLabel={`Parte ${i + 1}`} disabled={bloqueado} onPress={() => tocar(i)} style={[{ flex: 1 }, i > 0 && e.corte, pintadas.includes(i) && { backgroundColor: color(partes) }]} />)}</View>
}
function Elegir({ opciones, bloqueado, alCambiar }: PropsEntrada & { opciones: string[] }) {
  const [elegida, setElegida] = useState(-1)
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>{opciones.map((o, i) => <Pressable key={o} accessibilityRole="radio" accessibilityState={{ checked: i === elegida, disabled: bloqueado }} disabled={bloqueado} style={[e.opcion, i === elegida && e.elegida]} onPress={() => { setElegida(i); alCambiar(i) }}><Texto estilo={{ fontSize: 19 }}>{o}</Texto></Pressable>)}</View>
}
const soloNumeros = (t: string) => t.replace(/\D/g, '')
const NUMERO = { keyboardType: 'number-pad', autoComplete: 'off', returnKeyType: 'done' } as const

function Escribir({ antes, despues, bloqueado, alCambiar, alAceptar }: PropsEntrada & { antes: string; despues: string }) {
  const [texto, setTexto] = useState('')
  return <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>{antes !== '' && <Letra style={e.grande}>{antes}</Letra>}<TextInput {...NUMERO} maxLength={4} accessibilityLabel={`Tu respuesta${despues && ` en ${despues}`}`} value={texto} editable={!bloqueado} style={e.caja}
    onChangeText={x => { const t = soloNumeros(x); setTexto(t); alCambiar(t === '' ? null : Number(t)) }} onSubmitEditing={alAceptar} />{despues !== '' && <Letra>{despues}</Letra>}</View>
}
function EscribirFraccion({ bloqueado, alCambiar, alAceptar }: PropsEntrada) {
  const [n, setN] = useState(''), [d, setD] = useState(''), abajo = useRef<ComponentRef<typeof TextInput>>(null)
  const avisar = (x: string, y: string) => alCambiar(Number(x) && Number(y) ? { n: Number(x), d: Number(y) } : null), comun = { ...NUMERO, maxLength: 3, editable: !bloqueado, style: [e.caja, { width: 110 }] }
  return <View style={{ alignSelf: 'center', gap: 6 }}><TextInput {...comun} accessibilityLabel="Número de arriba" value={n} onChangeText={x => { const t = soloNumeros(x); setN(t); avisar(t, d) }} onSubmitEditing={() => abajo.current?.focus()} /><View style={{ height: 3, backgroundColor: C.tinta }} />
    <TextInput {...comun} ref={abajo} accessibilityLabel="Número de abajo" value={d} onChangeText={x => { const t = soloNumeros(x); setD(t); avisar(n, t) }} onSubmitEditing={alAceptar} /></View>
}

interface Props { practica: Practica; resuelto: boolean; alResponder: (r: Respuesta) => void; alSiguiente: () => void }
export function Ejercicio({ practica: p, resuelto, alResponder, alSiguiente }: Props) {
  const [respuesta, setRespuesta] = useState<Respuesta | null>(null)
  const comprobar = () => { if (respuesta !== null && !resuelto) alResponder(respuesta) }
  const comun = { bloqueado: resuelto, alCambiar: setRespuesta, alAceptar: comprobar }, { entrada } = p
  return <Hoja style={resuelto && { borderColor: C.bien, borderWidth: 2 }}><Texto estilo={{ fontWeight: '700' }}>{p.enunciado}</Texto>{p.problema !== '' && <Letra style={e.grande}>{p.problema}</Letra>}
    {entrada.tipo === 'pintar' && <Pintar {...comun} partes={entrada.partes} />}{entrada.tipo === 'elegir' && <Elegir {...comun} opciones={entrada.opciones} />}
    {entrada.tipo === 'escribir' && <Escribir {...comun} antes={entrada.antes} despues={entrada.despues} />}{entrada.tipo === 'fraccion' && <EscribirFraccion {...comun} />}
    <Boton tono="pri" texto={resuelto ? 'Siguiente' : 'Comprobar'} inactivo={!resuelto && respuesta === null} alTocar={resuelto ? alSiguiente : comprobar} /></Hoja>
}
const e = StyleSheet.create({
  tira: { flexDirection: 'row', height: 64, borderWidth: 3, borderColor: C.tinta, borderRadius: 12, overflow: 'hidden', backgroundColor: '#fff' }, corte: { borderLeftWidth: 2, borderLeftColor: C.tinta },
  opcion: { flexGrow: 1, minWidth: 110, minHeight: 58, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: C.linea, borderRadius: 14, padding: 10 }, elegida: { borderColor: C.accion, backgroundColor: C.claro },
  grande: { fontSize: 25, lineHeight: 33, fontWeight: '800' }, caja: { minWidth: 92, minHeight: 56, borderWidth: 2, borderColor: C.accion, borderRadius: 14, textAlign: 'center', fontSize: 24, fontWeight: '700', color: C.tinta, backgroundColor: '#fff' },
})
