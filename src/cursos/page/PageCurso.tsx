import { useLocalSearchParams } from 'expo-router'
import { cursosManager } from '@/cursos/manager/cursosManager'
import { usePantalla } from '@/shared/hooks/usePantalla'
import { useSesion } from '@/shared/hooks/useSesion'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import TemplateCurso from '../templates/TemplateCurso'

export default function PageCurso() {
  const { cursoId } = useLocalSearchParams<{ cursoId: string }>(), { rol } = useSesion().perfil
  const { datos, error, recargar } = usePantalla(() => cursosManager.curso(cursoId), [cursoId])
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  if (!datos.curso) return <TemplateNoEncontrado />
  return <TemplateCurso curso={datos.curso} periodos={datos.periodos} familia={rol === 'alumno' || rol === 'padre'} alRecargar={recargar} />
}
