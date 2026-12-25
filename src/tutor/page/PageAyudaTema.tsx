import { useLocalSearchParams } from 'expo-router'
import { useAgente } from '@/shared/hooks/useAgente'
import { useCarga } from '@/shared/hooks/useCarga'
import { useSesion } from '@/shared/hooks/useSesion'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import { tutorManager } from '@/tutor/manager/tutorManager'
import TemplateTutor from '../templates/TemplateTutor'

/* Ayuda de una pregunta de Matemática: ejemplos del mismo tema, nunca con los números de la tarea. */
export default function PageAyudaTema() {
  const { tareaId, n } = useLocalSearchParams<{ tareaId: string; n: string }>(), { perfil } = useSesion()
  const { datos, error, recargar } = useCarga(() => tutorManager.ayudar(tareaId, Number(n) || 0, perfil), [tareaId, n, perfil.id])
  const { estado, pensando, actuar, volver } = useAgente(null, datos?.inicio, tutorManager, `/tarea/${tareaId}`)
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  if (!estado) return <TemplateNoEncontrado />
  return <TemplateTutor titulo={`Ayuda con: ${datos.pregunta}`} prueba={false} aviso="Aquí verás ejemplos parecidos. Tu pregunta la resuelves tú." pensando={pensando} estado={estado} alActuar={actuar} alVolver={volver} />
}
