import type { CuerpoLogin } from '@/authentication/service/authenticationService'
import { FormLogin } from '../components/FormLogin'
import { Portada } from '../components/Portada'

export default function TemplateLogin({ alEnviar = async () => '' }: { alEnviar?: (c: CuerpoLogin) => Promise<string> }) {
  return <Portada><FormLogin alEnviar={alEnviar} /></Portada>
}
