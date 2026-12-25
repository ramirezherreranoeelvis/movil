import { usePathname } from 'expo-router'
import { useEffect, useRef } from 'react'
import { AppState } from 'react-native'
import type { Perfil } from '@/shared/tipos'
import { usoManager } from '@/uso/manager/usoManager'

const CADA = 60_000
/* Lo mismo que en la web: cuándo un alumno usa la plataforma. Devuelve la función que anota cada toque. */
export function useUso(perfil: Perfil | undefined) {
  const ruta = usePathname(), id = perfil?.rol === 'alumno' ? perfil.id : '', hizo = useRef(false)
  useEffect(() => { if (id) void usoManager.registrar(id, ruta, 'pagina') }, [id, ruta])
  useEffect(() => {
    if (!id) return
    const reloj = setInterval(() => { if (hizo.current && AppState.currentState === 'active') void usoManager.registrar(id, ruta, 'activo'); hizo.current = false }, CADA)
    return () => clearInterval(reloj)
  }, [id, ruta])
  return () => { hizo.current = true }
}
