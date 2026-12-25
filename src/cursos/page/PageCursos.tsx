import { useState } from 'react'
import { cursosManager } from '@/cursos/manager/cursosManager'
import { usePantalla } from '@/shared/hooks/usePantalla'
import { useSesion } from '@/shared/hooks/useSesion'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateCursos from '../templates/TemplateCursos'

export default function PageCursos() {
  const { perfil, alumno, hijos, elegirHijo } = useSesion(), [anio, setAnio] = useState<number | null>(null)
  const { datos, error, recargar } = usePantalla(() => cursosManager.lista(perfil.rol, alumno, anio), [perfil.rol, alumno?.id, anio])
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  return <TemplateCursos lista={datos} hijos={hijos} hijo={alumno?.id ?? ''} alElegirAnio={setAnio} alElegirHijo={elegirHijo} alRecargar={recargar} />
}
