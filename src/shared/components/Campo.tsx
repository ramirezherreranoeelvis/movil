import { useState } from 'react'
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native'
import { C } from '../estilos/tema'
import { Letra } from './Basicas'
import { Icono } from './Icono'

export function Campo({ titulo, style, ...r }: TextInputProps & { titulo: string }) {
  return <View style={{ gap: 6 }}><Letra clase="fuerte">{titulo}</Letra><TextInput accessibilityLabel={titulo} placeholderTextColor={C.suave} {...r} style={[e.caja, r.multiline && e.alta, style]} /></View>
}
/* La contraseña con su botón para verla. */
export function CampoClave({ titulo, valor, alCambiar, nueva = false }: { titulo: string; valor: string; alCambiar: (t: string) => void; nueva?: boolean }) {
  const [ver, setVer] = useState(false)
  return <View style={{ gap: 6 }}><Letra clase="fuerte">{titulo}</Letra><View><TextInput accessibilityLabel={titulo} value={valor} onChangeText={alCambiar} secureTextEntry={!ver} autoCapitalize="none" autoCorrect={false} autoComplete={nueva ? 'new-password' : 'current-password'} style={[e.caja, { paddingRight: 54 }]} />
    <Pressable accessibilityRole="button" accessibilityLabel={ver ? 'Ocultar contraseña' : 'Ver contraseña'} style={e.ojo} onPress={() => setVer(!ver)}><Icono nombre={ver ? 'ocultar' : 'ver'} color={C.suave} /></Pressable></View>{nueva && <Letra clase="chico">Al menos 8 caracteres.</Letra>}</View>
}
const e = StyleSheet.create({
  caja: { minHeight: 50, borderWidth: 2, borderColor: C.linea, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, fontSize: 16.5, color: C.tinta, backgroundColor: '#fff' },
  alta: { minHeight: 110, textAlignVertical: 'top' }, ojo: { position: 'absolute', right: 2, top: 1, width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
})
