import { useState } from 'react'
import { Letra } from '@/shared/components/Basicas'
import { Vacio } from '@/shared/components/Piezas'
import { Selector } from '@/shared/components/Selector'
import Pantalla from '@/shared/templates/Pantalla'
import type { Archivo } from '@/shared/tipos'
import { FILTROS, type Entrega, type Filtro, type Tarea } from '@/tareas/service/tareasService'
import { ENTREGAS, TAREA } from '@/tareas/tareasPrueba'
import { CardAlumno, type Calificar } from '../components/CardAlumno'
import { CardIndicaciones, EncabezadoTarea } from '../components/CardIndicaciones'

/* El docente revisa y califica. Responder dudas, dispensar y recordar se hacen en la web. */
interface Props { tarea?: Tarea; entregas?: Entrega[]; dueno?: boolean; alCalificar?: Calificar; alAbrirArchivo?: (a: Archivo) => void; alRecargar?: () => Promise<void> }
export default function TemplateTareaDocente({ tarea = TAREA, entregas = ENTREGAS, dueno = true, alCalificar = () => {}, alAbrirArchivo = () => {}, alRecargar }: Props) {
  const [filtro, setFiltro] = useState<Filtro>('todos'), lista = entregas.filter(FILTROS[filtro][1])
  return <Pantalla alRecargar={alRecargar}><EncabezadoTarea tarea={tarea} /><CardIndicaciones tarea={tarea} alAbrirArchivo={alAbrirArchivo} /><Letra clase="sub">Entregas</Letra>
    <Selector nombre="Filtro" opciones={(Object.keys(FILTROS) as Filtro[]).map(f => ({ valor: f, texto: `${FILTROS[f][0]} (${entregas.filter(FILTROS[f][1]).length})` }))} elegido={filtro} alElegir={setFiltro} />
    {lista.length ? lista.map(e => <CardAlumno key={e.alumno.id} entrega={e} califica={dueno && tarea.conNota} alCalificar={alCalificar} alAbrirArchivo={alAbrirArchivo} />) : <Vacio>No hay alumnos en esta lista.</Vacio>}</Pantalla>
}
