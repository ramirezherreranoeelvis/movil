import { usePathname } from 'expo-router'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { AppState } from 'react-native'
import { marcoManager } from '@/marco/manager/marcoManager'
import { MarcoContext } from '@/shared/hooks/useAvisosNuevos'
import { useSesion } from '@/shared/hooks/useSesion'
import TemplateMarco from '../templates/TemplateMarco'

const CADA = 60_000
/* El menú y los avisos sin leer. Cuenta al cambiar de página, al volver a la app y cada minuto. */
export default function PageMarco() {
  const { perfil } = useSesion(), ruta = usePathname(), [sinLeer, setSinLeer] = useState(0)
  const contarAvisos = useCallback(async () => { const n = await marcoManager.sinLeer(perfil.id); if (n !== null) setSinLeer(n) }, [perfil.id]), contexto = useMemo(() => ({ contarAvisos }), [contarAvisos])
  useEffect(() => {
    const contar = () => { if (AppState.currentState === 'active') void contarAvisos() }
    contar()
    const reloj = setInterval(contar, CADA), oyente = AppState.addEventListener('change', contar)
    return () => { clearInterval(reloj); oyente.remove() }
  }, [contarAvisos, ruta])
  return <MarcoContext value={contexto}><TemplateMarco sinLeer={sinLeer} /></MarcoContext>
}
