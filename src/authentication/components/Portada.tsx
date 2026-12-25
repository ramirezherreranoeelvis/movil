import { Image } from 'expo-image'
import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'
import { Letra } from '@/shared/components/Basicas'
import { C } from '@/shared/estilos/tema'
import Pantalla from '@/shared/templates/Pantalla'
import logo from '../../../assets/logo.png'

export function Portada({ children }: { children: ReactNode }) {
  return <Pantalla><View style={e.portada}><View style={e.escudo}><Image source={logo} accessibilityLabel="Escudo de la I.E. 2005 Retablo" contentFit="contain" style={{ width: 92, height: 101 }} /></View><Letra clase="titulo" color="#fff" centro>Agente académico</Letra><Letra color="#dbe5fb" centro>I.E. 2005 Retablo</Letra></View>{children}</Pantalla>
}
const e = StyleSheet.create({ portada: { alignItems: 'center', gap: 6, backgroundColor: C.accion, borderRadius: 18, borderBottomWidth: 5, borderBottomColor: C.rojo, padding: 22 }, escudo: { backgroundColor: '#fff', borderRadius: 16, padding: 10, marginBottom: 6 } })
