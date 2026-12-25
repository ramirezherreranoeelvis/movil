import { useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import type { PeriodoCurso } from '@/cursos/service/cursosService'
import { Hoja, Letra } from '@/shared/components/Basicas'
import { ir } from '@/shared/lib/navegar'
import { Etiqueta } from '@/shared/components/Piezas'
import { C } from '@/shared/estilos/tema'
import { fechaCorta } from '@/shared/lib/fechas'
import { plural } from '@/shared/lib/texto'

export function AcordeonPeriodo({ cursoId, periodo: p, abierto }: { cursoId: string; periodo: PeriodoCurso; abierto: boolean }) {
  const [ver, setVer] = useState(abierto)
  return <Hoja><Pressable accessibilityRole="button" accessibilityState={{ expanded: ver }} style={e.cab} onPress={() => setVer(!ver)}><View style={{ flex: 1 }}><Letra clase="sub">{p.nombre}</Letra>{p.inicio !== '' && <Letra clase="chico">{fechaCorta(p.inicio)} al {fechaCorta(p.fin)}</Letra>}</View>{p.actual && <Etiqueta tono="ojo">Vas aquí</Etiqueta>}<Letra clase="sub">{ver ? '−' : '+'}</Letra></Pressable>
    {ver && p.sesiones.map(s => <Pressable key={s.semana} accessibilityRole="link" style={[e.sesion, s.actual && { borderColor: C.accion, backgroundColor: C.claro }]} onPress={() => ir(`/curso/${cursoId}/sesion/${s.semana}`)}><Letra clase="fuerte" color={C.accion}>{s.semana}</Letra>
      <View style={{ flex: 1 }}><Letra clase="fuerte">{s.titulo}</Letra><Letra clase="chico">{[s.inicio && `Semana del ${fechaCorta(s.inicio)}${s.actual ? ' (esta semana)' : ''}`, s.materiales ? plural(s.materiales, 'material', 'materiales') : ''].filter(Boolean).join('. ')}</Letra></View></Pressable>)}</Hoja>
}
const e = StyleSheet.create({ cab: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48 }, sesion: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, borderWidth: 1, borderColor: C.linea, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8 } })
