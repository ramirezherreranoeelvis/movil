import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useEffect, useMemo, useState } from 'react'
import { View } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { EntrarContext } from '@/authentication/hooks/useEntrar'
import { authenticationManager } from '@/authentication/manager/authenticationManager'
import TemplateSinConexion from '@/marco/templates/TemplateSinConexion'
import { hayConexion } from '@/shared/api/supabase'
import { ProveedorTostada } from '@/shared/components/Tostada'
import { C } from '@/shared/estilos/tema'
import { useCarga } from '@/shared/hooks/useCarga'
import { SesionContext, type Sesion } from '@/shared/hooks/useSesion'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import { useUso } from '@/uso/hooks/useUso'

/* El permiso de verdad lo da la base de datos. Esto solo separa lo que se ve con sesión y sin sesión. */
const PRIVADAS = ['(menu)', 'curso/[cursoId]/index', 'curso/[cursoId]/notas', 'curso/[cursoId]/sesion/[semana]/index', 'curso/[cursoId]/sesion/[semana]/practica/index', 'curso/[cursoId]/sesion/[semana]/practica/[tema]',
  'tarea/[tareaId]/index', 'tarea/[tareaId]/tutor', 'tarea/[tareaId]/lectura', 'tarea/[tareaId]/ayuda/[n]/index', 'tarea/[tareaId]/ayuda/[n]/ejemplos', 'calificacion/[calificacionId]']

function Rutas() {
  const { datos, error, recargar } = useCarga(authenticationManager.sesionActual), actual = datos?.sesion ?? null, [elegido, setElegido] = useState<string | null>(null), anotar = useUso(actual?.perfil)
  useEffect(() => authenticationManager.alCerrarse(() => void recargar()), [recargar])
  const sesion = useMemo<Sesion | null>(() => actual && {
    perfil: actual.perfil, hijos: actual.hijos, alumno: authenticationManager.alumnoVisto(actual.perfil, actual.hijos, elegido ?? actual.hijo),
    elegirHijo: id => { authenticationManager.guardarHijo(id); setElegido(id) }, salir: authenticationManager.salir,
  }, [actual, elegido])
  /* Al cerrar sesión, las pantallas que se están cerrando todavía leen la última sesión por un instante. */
  const [ultima, setUltima] = useState(sesion)
  if (sesion && sesion !== ultima) setUltima(sesion)
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  return <SesionContext value={sesion ?? ultima}><EntrarContext value={recargar}><View style={{ flex: 1 }} onTouchStart={anotar}><Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.fondo } }}>
    <Stack.Protected guard={!sesion}><Stack.Screen name="entrar" /><Stack.Screen name="solicitar-acceso" /></Stack.Protected>
    <Stack.Protected guard={Boolean(sesion)}>{PRIVADAS.map(name => <Stack.Screen key={name} name={name} />)}</Stack.Protected></Stack></View></EntrarContext></SesionContext>
}
export default function Aplicacion() {
  return <SafeAreaProvider><StatusBar style="dark" /><ProveedorTostada>{hayConexion ? <Rutas /> : <TemplateSinConexion />}</ProveedorTostada></SafeAreaProvider>
}
