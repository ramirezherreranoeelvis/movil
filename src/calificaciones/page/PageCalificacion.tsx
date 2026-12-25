import { useLocalSearchParams } from 'expo-router'
import { calificacionesManager } from '@/calificaciones/manager/calificacionesManager'
import { usePantalla } from '@/shared/hooks/usePantalla'
import { useSesion } from '@/shared/hooks/useSesion'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import TemplateCalificacion from '../templates/TemplateCalificacion'

export default function PageCalificacion() {
  const { calificacionId } = useLocalSearchParams<{ calificacionId: string }>(), { perfil, alumno } = useSesion()
  const { datos, error, recargar } = usePantalla(() => calificacionesManager.obtener(calificacionId, perfil.rol, alumno), [calificacionId, perfil.rol, alumno?.id])
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  if (!datos.calificacion) return <TemplateNoEncontrado />
  return <TemplateCalificacion calificacion={datos.calificacion} alRecargar={recargar} />
}
