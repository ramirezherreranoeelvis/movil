import { Cabecera, ElegirHijo, Vacio } from '@/shared/components/Piezas'
import { Selector } from '@/shared/components/Selector'
import { CLASES } from '@/shared/datosPrueba'
import Pantalla from '@/shared/templates/Pantalla'
import type { Clase, Persona, Rol, Seccion } from '@/shared/tipos'
import { AgendaDia } from '../components/AgendaDia'

interface Props { rol?: Rol; clases?: Clase[]; secciones?: Seccion[]; seccion?: Seccion | null; diaHoy?: number; hijos?: Persona[]; hijo?: string; alElegirSeccion?: (id: string) => void; alElegirHijo?: (id: string) => void; alRecargar?: () => Promise<void> }
export default function TemplateHorario({ rol = 'alumno', clases = CLASES, secciones = [], seccion = CLASES[0].curso.seccion, diaHoy = 1, hijos = [], hijo = '', alElegirSeccion = () => {}, alElegirHijo = () => {}, alRecargar }: Props) {
  const docente = rol === 'docente'
  return <Pantalla alRecargar={alRecargar}><Cabecera titulo="Horario" sub={docente ? 'Tus clases de la semana' : seccion?.nombre}>{secciones.length > 1 ? <Selector nombre="Sección" opciones={secciones.map(s => ({ valor: s.id, texto: s.nombre }))} elegido={seccion?.id ?? ''} alElegir={alElegirSeccion} /> : <ElegirHijo hijos={hijos} elegido={hijo} alElegir={alElegirHijo} />}</Cabecera>
    {docente || seccion ? <AgendaDia clases={clases} diaHoy={diaHoy} conSeccion={docente} /> : <Vacio>Todavía no hay un horario.</Vacio>}</Pantalla>
}
