import { router } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { AppState } from 'react-native'
import { avanceManager } from '@/shared/agente/avanceManager'
import type { Avance, Paso } from '@/shared/agente/avanceService'
import { useAvisar } from '@/shared/hooks/useAvisar'
import { useConsulta } from '@/shared/hooks/useConsulta'
import { useSesion } from '@/shared/hooks/useSesion'
import { intentar } from '@/shared/lib/intentar'

interface Motor<E extends Avance, A> { avanzar: (estado: E, accion: A) => Paso<E>; consultar: (paso: Paso<E>) => Promise<Paso<E>> }
/* Igual que en la web: aplica cada acción y guarda lo que cambió, también si se va internet. Sin tarea es práctica libre: no se guarda nada.
   Lo pendiente se envía al volver a abrir la app. */
export function useAgente<E extends Avance, A>(tarea: string | null, inicio: Paso<E> | null | undefined, { avanzar, consultar }: Motor<E, A>, volverA = `/tarea/${tarea}`) {
  const { perfil } = useSesion(), avisar = useAvisar(), alumno = perfil.rol === 'alumno'
  const [propio, setPropio] = useState<{ inicio: Paso<E>; estado: E } | null>(null), estado = propio && propio.inicio === inicio ? propio.estado : inicio?.estado ?? null

  const { pensando, consultarSi } = useConsulta()
  const guardar = async (paso: Paso<E>) => { if (!tarea) return; const mensaje = await intentar(() => avanceManager.guardar(tarea, perfil, paso)); if (mensaje) avisar(`${mensaje} Tu avance queda guardado en este celular.`, true) }
  const alAbrir = useRef(guardar)
  useEffect(() => { alAbrir.current = guardar })
  useEffect(() => { if (inicio) void alAbrir.current(inicio) }, [inicio])
  useEffect(() => {
    if (!alumno || !tarea) return
    const oyente = AppState.addEventListener('change', como => { if (como === 'active') void intentar(() => avanceManager.enviar(tarea, perfil.id)) })
    return () => oyente.remove()
  }, [alumno, tarea, perfil.id])

  const actuar = (accion: A) => { if (!estado || !inicio || pensando) return; consultarSi(avanzar(estado, accion), consultar, paso => { setPropio({ inicio, estado: paso.estado }); void guardar(paso) }) }
  const volver = async () => { if (alumno && tarea) await intentar(() => avanceManager.enviar(tarea, perfil.id)); if (router.canGoBack()) router.back(); else router.replace(volverA as never) }
  return { estado, prueba: !alumno, pensando, actuar, volver: () => void volver() }
}
