import type { SesionCurso } from '@/sesiones/service/sesionesService'
import { Boton } from '@/shared/components/Basicas'
import { CabeceraCurso, Vacio } from '@/shared/components/Piezas'
import { CURSO } from '@/shared/datosPrueba'
import { enlaceCurso } from '@/shared/lib/comunService'
import { fechaCorta } from '@/shared/lib/fechas'
import Pantalla from '@/shared/templates/Pantalla'
import type { Archivo } from '@/shared/tipos'
import { MaterialCard } from '../components/MaterialCard'

const SESION: SesionCurso = { id: 's30', curso: CURSO, semana: 30, titulo: 'Ecuaciones', inicio: '2026-11-02', lecturas: [], materiales: [] }
interface Props { sesion?: SesionCurso; familia?: boolean; alAbrirArchivo?: (a: Archivo) => void; alRecargar?: () => Promise<void> }
export default function TemplateSesion({ sesion = SESION, familia = true, alAbrirArchivo = () => {}, alRecargar }: Props) {
  const { curso, materiales, semana } = sesion
  return <Pantalla alRecargar={alRecargar}><CabeceraCurso curso={curso.nombre} titulo={sesion.titulo} sub={`Sesión ${semana}${sesion.inicio && `, semana del ${fechaCorta(sesion.inicio)}`}`} volver={enlaceCurso(curso)}><Boton a={`/curso/${curso.id}/sesion/${semana}/practica`} texto="Practicar con el agente" /></CabeceraCurso>
    {materiales.length ? materiales.map(m => <MaterialCard key={m.id} material={m} familia={familia} alAbrirArchivo={alAbrirArchivo} />) : <Vacio>{familia ? 'El docente todavía no ha subido material a esta sesión.' : 'Esta sesión está vacía. El material se agrega desde la web.'}</Vacio>}</Pantalla>
}
