import type { ReactNode } from 'react'
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type StyleProp, type TextProps, type ViewStyle } from 'react-native'
import { C } from '../estilos/tema'
import { ir } from '../lib/navegar'

/* Las piezas con las que se arma todo lo demás. */
type Clase = 'cuerpo' | 'titulo' | 'sub' | 'chico' | 'fuerte'
export function Letra({ clase = 'cuerpo', color, centro, style, ...r }: TextProps & { clase?: Clase; color?: string; centro?: boolean }) {
  return <Text accessibilityRole={clase === 'titulo' || clase === 'sub' ? 'header' : undefined} {...r} style={[e[clase], color ? { color } : null, centro ? { textAlign: 'center' } : null, style]} />
}
export function Hoja({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[e.hoja, style]}>{children}</View>
}
export function Fila({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[e.fila, style]}>{children}</View>
}

interface PropsBoton { texto: string; a?: string; tono?: 'normal' | 'pri' | 'ama'; ocupado?: boolean; inactivo?: boolean; etiqueta?: string; alTocar?: () => void }
export function Boton({ texto, a, tono = 'normal', ocupado = false, inactivo = false, etiqueta, alTocar }: PropsBoton) {
  const quieto = ocupado || inactivo, letra = tono === 'pri' ? '#fff' : C.tinta
  return <Pressable accessibilityRole={a ? 'link' : 'button'} accessibilityLabel={etiqueta ?? texto} accessibilityState={{ disabled: quieto, busy: ocupado }} disabled={quieto} onPress={() => { if (a) ir(a); else alTocar?.() }}
    style={({ pressed }) => [e.boton, tono === 'pri' && e.pri, tono === 'ama' && e.ama, quieto && { opacity: .5 }, pressed && { opacity: .8 }]}>{ocupado && <ActivityIndicator color={letra} />}<Text style={[e.botonLetra, { color: letra }]}>{texto}</Text></Pressable>
}
export function Enlace({ texto, a, alTocar }: { texto: string; a?: string; alTocar?: () => void }) {
  return <Pressable accessibilityRole="link" hitSlop={8} style={e.enlace} onPress={() => { if (a) ir(a); else alTocar?.() }}><Text style={e.enlaceLetra}>{texto}</Text></Pressable>
}
const e = StyleSheet.create({
  cuerpo: { fontSize: 16.5, lineHeight: 25, color: C.tinta }, titulo: { fontSize: 25, lineHeight: 31, fontWeight: '800', color: C.tinta }, sub: { fontSize: 18.5, lineHeight: 25, fontWeight: '700', color: C.tinta },
  chico: { fontSize: 14.5, lineHeight: 20, color: C.suave }, fuerte: { fontSize: 16.5, lineHeight: 23, fontWeight: '700', color: C.tinta },
  hoja: { backgroundColor: C.hoja, borderRadius: 18, borderWidth: 1, borderColor: C.linea, padding: 16, gap: 10 }, fila: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  boton: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 14, borderWidth: 2, borderColor: C.linea, backgroundColor: '#fff' },
  pri: { backgroundColor: C.accion, borderColor: C.accion }, ama: { backgroundColor: C.amarillo, borderColor: C.amarillo }, botonLetra: { fontSize: 16, fontWeight: '700', textAlign: 'center', flexShrink: 1 },
  enlace: { minHeight: 40, justifyContent: 'center', alignSelf: 'flex-start' }, enlaceLetra: { fontSize: 16, fontWeight: '600', color: C.accion, textDecorationLine: 'underline' },
})
