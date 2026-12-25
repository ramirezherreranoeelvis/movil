import { Pressable, ScrollView, StyleSheet, Text } from 'react-native'
import { C } from '../estilos/tema'

/* Reemplaza a la lista desplegable de la web: en el celular es más fácil tocar una opción que se ve. */
export function Selector<V extends string>({ nombre, opciones, elegido, alElegir }: { nombre: string; opciones: { valor: V; texto: string }[]; elegido: V; alElegir: (v: V) => void }) {
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityLabel={nombre} contentContainerStyle={{ gap: 8 }}>{opciones.map(o => { const si = o.valor === elegido
    return <Pressable key={o.valor} accessibilityRole="radio" accessibilityState={{ checked: si }} style={[e.op, si && e.si]} onPress={() => { if (!si) alElegir(o.valor) }}><Text style={[e.letra, si && { color: '#fff' }]}>{o.texto}</Text></Pressable> })}</ScrollView>
}
const e = StyleSheet.create({ op: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 15, borderRadius: 22, borderWidth: 2, borderColor: C.linea, backgroundColor: '#fff' }, si: { backgroundColor: C.accion, borderColor: C.accion }, letra: { fontSize: 15.5, fontWeight: '600', color: C.tinta } })
