import type { PeriodoCurso } from '@/cursos/service/cursosService'
import { EncabezadoCurso } from '@/shared/components/EncabezadoCurso'
import { CURSO } from '@/shared/datosPrueba'
import Pantalla from '@/shared/templates/Pantalla'
import type { Curso } from '@/shared/tipos'
import { AcordeonPeriodo } from '../components/AcordeonPeriodo'

const PERIODOS: PeriodoCurso[] = [{ nombre: 'Bimestre 1', inicio: '2026-03-16', fin: '2026-05-15', actual: true, sesiones: [{ semana: 1, titulo: 'Números de seis cifras', inicio: '2026-03-16', materiales: 2, actual: true }] }]
export default function TemplateCurso({ curso = CURSO, periodos = PERIODOS, familia = true, alRecargar }: { curso?: Curso; periodos?: PeriodoCurso[]; familia?: boolean; alRecargar?: () => Promise<void> }) {
  const hayActual = periodos.some(p => p.actual)
  return <Pantalla alRecargar={alRecargar}><EncabezadoCurso curso={curso} conNotas={familia} />{periodos.map((p, i) => <AcordeonPeriodo key={p.nombre} cursoId={curso.id} periodo={p} abierto={hayActual ? p.actual : !i} />)}</Pantalla>
}
