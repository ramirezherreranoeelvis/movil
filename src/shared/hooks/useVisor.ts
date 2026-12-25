import { openBrowserAsync } from 'expo-web-browser'
import { archivosManager } from '@/shared/archivos/archivosManager'
import { intentar } from '@/shared/lib/intentar'
import type { Archivo } from '@/shared/tipos'
import { useAvisar } from '@/shared/hooks/useAvisar'

/* Abre un archivo privado con un enlace que dura una hora. */
export function useVisor() {
  const avisar = useAvisar()
  return async (a: Archivo) => { const error = await intentar(async () => { await openBrowserAsync((await archivosManager.abrir(a)).url) }); if (error) avisar(error, true) }
}
