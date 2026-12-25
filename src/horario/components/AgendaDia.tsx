import { useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { Hoja, Letra } from '@/shared/components/Basicas'
import { ir } from '@/shared/lib/navegar'
import { DIAS } from '@/shared/constantes'
import { C, colorDe } from '@/shared/estilos/tema'
import { armarHorario } from '@/shared/lib/comunService'
import { horas } from '@/shared/lib/fechas'
import type { Clase } from '@/shared/tipos'

/* La agenda de un solo día. diaHoy: 1 es lunes; sábado y domingo no se marcan. */
export function AgendaDia({ clases, diaHoy, conSeccion }: { clases: Clase[]; diaHoy: number; conSeccion: boolean }) {
  const [dia, setDia] = useState(diaHoy <= 5 ? diaHoy - 1 : 0)
  return <Hoja><View style={{ flexDirection: 'row', gap: 6 }}>{DIAS.map((n, i) => <Pressable key={n} accessibilityRole="tab" accessibilityState={{ selected: i === dia }} accessibilityLabel={i === diaHoy - 1 ? `${n}, hoy` : n} style={[e.dia, i === diaHoy - 1 && { borderColor: C.amarillo }, i === dia && { backgroundColor: C.accion, borderColor: C.accion }]} onPress={() => setDia(i)}><Letra clase="fuerte" color={i === dia ? '#fff' : C.tinta}>{n.slice(0, 3)}</Letra></Pressable>)}</View>
    <Letra clase="sub">{DIAS[dia]}{dia === diaHoy - 1 ? ', hoy' : ''}</Letra>
    {armarHorario(clases).map(f => <View key={f.inicio + f.fin} style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}><Letra clase="chico" style={{ width: 92 }}>{horas(f.inicio, f.fin)}</Letra><View style={{ flex: 1, gap: 6 }}>{f.recreo ? <Letra clase="chico">Recreo</Letra> : f.dias[dia].length ? f.dias[dia].map(c => <Pressable key={c.id} accessibilityRole="link" style={[e.clase, { backgroundColor: colorDe(c.curso.nombre) }]} onPress={() => ir(`/curso/${c.curso.id}`)}><Letra clase="fuerte" color="#fff">{c.curso.nombre}</Letra><Letra clase="chico" color="#fff">{conSeccion ? c.curso.seccion.nombre : c.curso.docente}</Letra></Pressable>) : <Letra clase="chico">Libre</Letra>}</View></View>)}</Hoja>
}
const e = StyleSheet.create({ dia: { flex: 1, minHeight: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 2, borderColor: C.linea }, clase: { borderRadius: 12, padding: 10 } })
