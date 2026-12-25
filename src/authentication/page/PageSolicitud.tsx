import { router } from 'expo-router'
import { authenticationManager } from '@/authentication/manager/authenticationManager'
import { useAvisar } from '@/shared/hooks/useAvisar'
import { intentar } from '@/shared/lib/intentar'
import TemplateSolicitud from '../templates/TemplateSolicitud'

export default function PageSolicitud() {
  const avisar = useAvisar()
  return <TemplateSolicitud alEnviar={cuerpo => intentar(async () => {
    await authenticationManager.solicitar(cuerpo)
    avisar('Solicitud enviada. Podrás entrar cuando el director la valide.')
    router.back()
  })} />
}
