import { useState, type ReactNode } from 'react'
import { KeyboardAvoidingView, RefreshControl, ScrollView } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { C } from '../estilos/tema'

/* El fondo y los márgenes de todas las pantallas. Con alRecargar se actualiza deslizando hacia abajo. Cuando cambia «inicio», vuelve arriba. */
export default function Pantalla({ children, alRecargar, inicio }: { children: ReactNode; alRecargar?: () => Promise<void>; inicio?: string | number }) {
  const { top, bottom } = useSafeAreaInsets(), [girando, setGirando] = useState(false)
  const recargar = async () => { setGirando(true); await alRecargar?.(); setGirando(false) }
  return <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: C.fondo }}><ScrollView key={inicio} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: top + 14, paddingBottom: bottom + 28, paddingHorizontal: 16, gap: 16 }}
    refreshControl={alRecargar && <RefreshControl refreshing={girando} onRefresh={() => void recargar()} colors={[C.accion]} tintColor={C.accion} />}>{children}</ScrollView></KeyboardAvoidingView>
}
