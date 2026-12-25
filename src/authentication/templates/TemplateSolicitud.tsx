import type { CuerpoSolicitud } from '@/authentication/service/authenticationService'
import { FormSolicitud } from '../components/FormSolicitud'
import { Portada } from '../components/Portada'

export default function TemplateSolicitud({ alEnviar = async () => '' }: { alEnviar?: (c: CuerpoSolicitud) => Promise<string> }) {
  return <Portada><FormSolicitud alEnviar={alEnviar} /></Portada>
}
