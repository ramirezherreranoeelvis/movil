import { useLocalSearchParams } from 'expo-router'
import { TEMAS_MATE } from '@/shared/constantes'
import { useAgente } from '@/shared/hooks/useAgente'
import { useCarga } from '@/shared/hooks/useCarga'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import type { TemaMate } from '@/shared/tipos'
import { tutorManager } from '@/tutor/manager/tutorManager'
import TemplateTutor from '../templates/TemplateTutor'

/* Práctica libre de un tema que está en los documentos de la sesión. No se guarda. */
export default function PagePracticaTema() {
  const { cursoId, semana, tema } = useLocalSearchParams<{ cursoId: string; semana: string; tema: string }>()
  const { datos, error, recargar } = useCarga(() => tutorManager.practicar(cursoId, Number(semana) || 0, tema), [cursoId, semana, tema])
  const { estado, pensando, actuar, volver } = useAgente(null, datos?.inicio, tutorManager, `/curso/${cursoId}/sesion/${semana}/practica`)
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  if (!estado) return <TemplateNoEncontrado />
  return <TemplateTutor titulo={TEMAS_MATE[tema as TemaMate] ?? ''} prueba={false} pensando={pensando} estado={estado} alActuar={actuar} alVolver={volver} />
}
