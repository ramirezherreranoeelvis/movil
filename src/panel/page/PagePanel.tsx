import { useState } from 'react'
import { panelManager } from '@/panel/manager/panelManager'
import { usePantalla } from '@/shared/hooks/usePantalla'
import { useSesion } from '@/shared/hooks/useSesion'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplatePanelDirector from '../templates/TemplatePanelDirector'
import TemplatePanelDocente from '../templates/TemplatePanelDocente'
import TemplatePanelFamilia from '../templates/TemplatePanelFamilia'

/* Cada rol tiene su panel. */
export default function PagePanel() {
  const { rol } = useSesion().perfil
  return rol === 'docente' ? <PanelDocente /> : rol === 'director' ? <PanelDirector /> : <PanelFamilia />
}
function PanelFamilia() {
  const { perfil, alumno, hijos, elegirHijo } = useSesion(), { datos, error, recargar } = usePantalla(() => panelManager.familia(perfil, alumno), [perfil.id, alumno?.id])
  return datos ? <TemplatePanelFamilia panel={datos} hijos={hijos} hijo={alumno?.id ?? ''} alElegirHijo={elegirHijo} alRecargar={recargar} /> : <TemplateCarga error={error} alReintentar={recargar} />
}
function PanelDocente() {
  const { perfil } = useSesion(), { datos, error, recargar } = usePantalla(() => panelManager.docente(perfil), [perfil.id])
  return datos ? <TemplatePanelDocente panel={datos} alRecargar={recargar} /> : <TemplateCarga error={error} alReintentar={recargar} />
}
function PanelDirector() {
  const { perfil } = useSesion(), [seccion, setSeccion] = useState(''), { datos, error, recargar } = usePantalla(() => panelManager.director(perfil, seccion), [perfil.id, seccion])
  return datos ? <TemplatePanelDirector panel={datos} alElegirSeccion={setSeccion} alRecargar={recargar} /> : <TemplateCarga error={error} alReintentar={recargar} />
}
