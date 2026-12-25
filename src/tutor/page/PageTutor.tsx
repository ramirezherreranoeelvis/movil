import { useLocalSearchParams } from 'expo-router'
import { useAgente } from '@/shared/hooks/useAgente'
import { useCarga } from '@/shared/hooks/useCarga'
import { useSesion } from '@/shared/hooks/useSesion'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import { tutorManager } from '@/tutor/manager/tutorManager'
import TemplateTutor from '../templates/TemplateTutor'

export default function PageTutor() {
  const { tareaId } = useLocalSearchParams<{ tareaId: string }>(), { perfil } = useSesion()
  const { datos, error, recargar } = useCarga(() => tutorManager.abrir(tareaId, perfil), [tareaId, perfil.id])
  const { estado, prueba, pensando, actuar, volver } = useAgente(tareaId, datos?.inicio, tutorManager)
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  if (!estado) return <TemplateNoEncontrado />
  return <TemplateTutor titulo={datos.titulo ?? ''} prueba={prueba} pensando={pensando} estado={estado} alActuar={actuar} alVolver={volver} />
}
