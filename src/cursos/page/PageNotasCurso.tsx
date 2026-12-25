import { useLocalSearchParams } from 'expo-router'
import { cursosManager } from '@/cursos/manager/cursosManager'
import { usePantalla } from '@/shared/hooks/usePantalla'
import { useSesion } from '@/shared/hooks/useSesion'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import TemplateNotasCurso from '../templates/TemplateNotasCurso'

export default function PageNotasCurso() {
  const { cursoId } = useLocalSearchParams<{ cursoId: string }>(), { alumno } = useSesion()
  const { datos, error, recargar } = usePantalla(() => cursosManager.notas(cursoId, alumno), [cursoId, alumno?.id])
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  if (!datos.curso) return <TemplateNoEncontrado />
  return <TemplateNotasCurso curso={datos.curso} notas={datos.notas} nombre={alumno?.nombre} alRecargar={recargar} />
}
