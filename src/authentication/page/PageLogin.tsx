import { authenticationManager } from '@/authentication/manager/authenticationManager'
import { intentar } from '@/shared/lib/intentar'
import { useEntrar } from '../hooks/useEntrar'
import TemplateLogin from '../templates/TemplateLogin'

export default function PageLogin() {
  const alEntrar = useEntrar()
  return <TemplateLogin alEnviar={cuerpo => intentar(async () => { await authenticationManager.entrar(cuerpo); await alEntrar() })} />
}
