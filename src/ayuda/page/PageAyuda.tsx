import { useLocalSearchParams } from 'expo-router'
import { ayudaManager } from '@/ayuda/manager/ayudaManager'
import { useCarga } from '@/shared/hooks/useCarga'
import { useSesion } from '@/shared/hooks/useSesion'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import TemplateAyuda from '../templates/TemplateAyuda'

export default function PageAyuda() {
  const { tareaId, n } = useLocalSearchParams<{ tareaId: string; n: string }>(), { perfil } = useSesion()
  const { datos, error, recargar } = useCarga(() => ayudaManager.abrir(tareaId, Number(n) || 0, perfil), [tareaId, n, perfil.id])
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  if (!datos.tarea || !datos.ayuda) return <TemplateNoEncontrado />
  const { tarea } = datos
  return <TemplateAyuda key={n} curso={tarea.curso} titulo={tarea.titulo} volver={`/tarea/${tareaId}`} practica={`/curso/${tarea.cursoId}/sesion/${tarea.semana}/practica`} ayuda={datos.ayuda} />
}
