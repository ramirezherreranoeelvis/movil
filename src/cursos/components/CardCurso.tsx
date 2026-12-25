import { Pressable, StyleSheet, View } from 'react-native'
import type { TarjetaCurso } from '@/cursos/service/cursosService'
import { Letra } from '@/shared/components/Basicas'
import { ir } from '@/shared/lib/navegar'
import { Dibujo } from '@/shared/components/Dibujos'
import { C, colorDe } from '@/shared/estilos/tema'

const TONO = { '': C.suave, falta: C.ojo, listo: C.bien }
export function CardCurso({ curso, detalle, pie, tono }: TarjetaCurso) {
  return <Pressable accessibilityRole="link" style={e.card} onPress={() => ir(`/curso/${curso.id}`)}><View style={[e.dibujo, { backgroundColor: colorDe(curso.nombre) }]}><Dibujo curso={curso.nombre} ancho={78} /></View>
    <View style={{ flex: 1, padding: 12, gap: 2 }}><Letra clase="sub">{curso.nombre}</Letra><Letra clase="chico">{detalle}</Letra><Letra clase="fuerte" color={TONO[tono]}>{pie}</Letra></View></Pressable>
}
const e = StyleSheet.create({ card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: C.linea, overflow: 'hidden' }, dibujo: { width: 104, alignItems: 'center', justifyContent: 'center' } })
