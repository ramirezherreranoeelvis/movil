import Pantalla from '@/shared/templates/Pantalla'
import type { Archivo } from '@/shared/tipos'
import type { Duda, Entrega, Tarea } from '@/tareas/service/tareasService'
import { DUDAS, ENTREGAS, TAREA } from '@/tareas/tareasPrueba'
import { CardEntrega, type Entregar } from '../components/CardEntrega'
import { CardIndicaciones, EncabezadoTarea } from '../components/CardIndicaciones'
import { CardPreguntas } from '../components/CardPreguntas'
import { CardTutorial } from '../components/CardTutorial'
import { DudasFamilia } from '../components/DudasFamilia'

/* La tarea como la ven el alumno, que entrega, y su padre o madre, que solo mira. */
interface Props { tarea?: Tarea; entrega?: Entrega; dudas?: Duda[]; esAlumno?: boolean; alAbrirArchivo?: (a: Archivo) => void; alQuitarArchivo?: (a: Archivo) => void; alEntregar?: Entregar; alRecargar?: () => Promise<void> }
export default function TemplateTareaFamilia({ tarea = TAREA, entrega = ENTREGAS[0], dudas = DUDAS, esAlumno = true, alAbrirArchivo = () => {}, alQuitarArchivo = () => {}, alEntregar = async () => '', alRecargar }: Props) {
  return <Pantalla alRecargar={alRecargar}><EncabezadoTarea tarea={tarea} /><CardIndicaciones tarea={tarea} alAbrirArchivo={alAbrirArchivo} />{esAlumno && <CardPreguntas tarea={tarea.id} preguntas={tarea.preguntas} />}{tarea.tema && <CardTutorial tarea={tarea} tema={tarea.tema} entrega={entrega} esAlumno={esAlumno} />}
    <CardEntrega tarea={tarea} entrega={entrega} esAlumno={esAlumno} alEntregar={alEntregar} alAbrirArchivo={alAbrirArchivo} alQuitarArchivo={alQuitarArchivo} /><DudasFamilia dudas={dudas} /></Pantalla>
}
