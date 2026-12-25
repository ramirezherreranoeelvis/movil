import { useLocalSearchParams } from 'expo-router'
import { sesionesManager } from '@/sesiones/manager/sesionesManager'
import { SEMANAS } from '@/shared/constantes'
import { usePantalla } from '@/shared/hooks/usePantalla'
import { useSesion } from '@/shared/hooks/useSesion'
import { useVisor } from '@/shared/hooks/useVisor'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import TemplateSesion from '../templates/TemplateSesion'

export default function PageSesion() {
  const { cursoId, semana } = useLocalSearchParams<{ cursoId: string; semana: string }>(), { perfil, alumno } = useSesion(), abrir = useVisor(), n = Number(semana), valida = Number.isInteger(n) && n >= 1 && n <= SEMANAS
  const { datos, error, recargar } = usePantalla(async () => valida ? sesionesManager.obtener(cursoId, n, alumno, null) : { sesion: null }, [cursoId, n, alumno?.id])
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  if (!datos.sesion) return <TemplateNoEncontrado />
  return <TemplateSesion sesion={datos.sesion} familia={perfil.rol === 'alumno' || perfil.rol === 'padre'} alAbrirArchivo={a => void abrir(a)} alRecargar={recargar} />
}
