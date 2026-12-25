import { useState } from 'react'
import { horarioManager } from '@/horario/manager/horarioManager'
import { usePantalla } from '@/shared/hooks/usePantalla'
import { useSesion } from '@/shared/hooks/useSesion'
import { diaSemana, hoy } from '@/shared/lib/fechas'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateHorario from '../templates/TemplateHorario'

export default function PageHorario() {
  const { perfil, alumno, hijos, elegirHijo } = useSesion(), [seccion, setSeccion] = useState('')
  const { datos, error, recargar } = usePantalla(() => horarioManager.obtener(perfil.rol, alumno, seccion), [perfil.rol, alumno?.id, seccion])
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  return <TemplateHorario rol={perfil.rol} {...datos} diaHoy={diaSemana(hoy())} hijos={hijos} hijo={alumno?.id ?? ''} alElegirSeccion={setSeccion} alElegirHijo={elegirHijo} alRecargar={recargar} />
}
