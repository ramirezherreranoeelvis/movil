import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TostadaContext } from '@/shared/hooks/useAvisar'
import { C } from '../estilos/tema'
import { Letra } from './Basicas'

/* Un mensaje corto al pie de la pantalla. Los errores se quedan más tiempo. */
export function ProveedorTostada({ children }: { children: ReactNode }) {
  const [aviso, setAviso] = useState<{ texto: string; mal: boolean } | null>(null), { bottom } = useSafeAreaInsets()
  const avisar = useCallback((texto: string, mal = false) => setAviso(texto ? { texto, mal } : null), [])
  useEffect(() => { if (!aviso) return; const reloj = setTimeout(() => setAviso(null), aviso.mal ? 7000 : 4000); return () => clearTimeout(reloj) }, [aviso])
  return <TostadaContext value={avisar}>{children}{aviso && <View pointerEvents="none" accessibilityLiveRegion="polite" style={[e.caja, { bottom: bottom + 76, backgroundColor: aviso.mal ? C.mal : C.tinta }]}><Letra color="#fff" centro>{aviso.texto}</Letra></View>}</TostadaContext>
}
const e = StyleSheet.create({ caja: { position: 'absolute', left: 16, right: 16, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, elevation: 6 } })
