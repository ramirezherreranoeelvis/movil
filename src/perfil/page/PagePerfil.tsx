import { perfilManager } from '@/perfil/manager/perfilManager'
import { useAvisar } from '@/shared/hooks/useAvisar'
import { useSesion } from '@/shared/hooks/useSesion'
import { intentar } from '@/shared/lib/intentar'
import TemplatePerfil from '../templates/TemplatePerfil'

export default function PagePerfil() {
  const { perfil, hijos, salir } = useSesion(), avisar = useAvisar()
  return <TemplatePerfil perfil={perfil} hijos={hijos} alSalir={() => void salir()} alCambiarClave={cuerpo => intentar(async () => { await perfilManager.cambiarClave(cuerpo); avisar('Contraseña cambiada.') })} />
}
