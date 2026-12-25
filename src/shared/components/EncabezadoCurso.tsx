import { cursoConSeccion } from '@/shared/lib/comunService'
import type { Curso } from '@/shared/tipos'
import { Boton } from './Basicas'
import { CabeceraCurso } from './Piezas'

/* Título del curso. La familia tiene además el botón de sus notas. */
export function EncabezadoCurso({ curso, conNotas = false }: { curso: Curso; conNotas?: boolean }) {
  return <CabeceraCurso curso={curso.nombre} titulo={cursoConSeccion(curso)} sub={`${curso.docente}, ${curso.seccion.anio}`} volver={{ a: '/cursos', texto: 'Cursos' }}>{conNotas && <Boton a={`/curso/${curso.id}/notas`} texto="Ver notas" />}</CabeceraCurso>
}
