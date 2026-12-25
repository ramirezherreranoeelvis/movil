import { avisosManager } from '@/avisos/manager/avisosManager'
import { useAvisar } from '@/shared/hooks/useAvisar'
import { useAvisosNuevos } from '@/shared/hooks/useAvisosNuevos'
import { usePantalla } from '@/shared/hooks/usePantalla'
import { useSesion } from '@/shared/hooks/useSesion'
import { intentar } from '@/shared/lib/intentar'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateAvisos from '../templates/TemplateAvisos'

export default function PageAvisos() {
  const { perfil } = useSesion(), avisar = useAvisar(), contarAvisos = useAvisosNuevos()
  const { datos, error, recargar } = usePantalla(() => avisosManager.recibidos(perfil), [perfil.id])
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  const marcar = async (accion: () => Promise<unknown>) => { const mensaje = await intentar(accion); if (mensaje) avisar(mensaje, true); await Promise.all([recargar(), contarAvisos()]) }
  return <TemplateAvisos avisos={datos} alLeer={a => void marcar(() => avisosManager.marcarLeido(a.id))} alLeerTodo={() => void marcar(avisosManager.marcarTodos)} alRecargar={recargar} />
}
