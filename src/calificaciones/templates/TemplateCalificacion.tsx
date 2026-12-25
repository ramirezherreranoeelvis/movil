import type { Calificacion } from '@/calificaciones/service/calificacionesService'
import { Fila, Hoja, Letra } from '@/shared/components/Basicas'
import { CabeceraCurso, LetraNota, Vacio } from '@/shared/components/Piezas'
import { ESCALA } from '@/shared/constantes'
import { CURSO } from '@/shared/datosPrueba'
import Pantalla from '@/shared/templates/Pantalla'

const CALIFICACION: Calificacion = { id: 'k1', titulo: 'Exposición', publicada: true, curso: CURSO, semana: 30, criterios: [], filas: [] }
/* Aquí solo se mira. La nota directa y la rúbrica se ponen desde la web. */
export default function TemplateCalificacion({ calificacion: c = CALIFICACION, alRecargar }: { calificacion?: Calificacion; alRecargar?: () => Promise<void> }) {
  return <Pantalla alRecargar={alRecargar}><CabeceraCurso curso={c.curso.nombre} titulo={c.titulo} sub="Nota directa del docente" volver={{ a: `/curso/${c.curso.id}/sesion/${c.semana}`, texto: `${c.curso.nombre}, sesión ${c.semana}` }} />
    {c.filas.length ? c.filas.map(f => <Hoja key={f.alumno.id}><Letra clase="sub">{f.alumno.nombre}</Letra><Fila>{f.nota ? <><LetraNota nota={f.nota} /><Letra>{ESCALA[f.nota]}</Letra></> : <Letra>Sin nota</Letra>}</Fila>{f.criterios && c.criterios.map((x, i) => <Letra key={x}>{f.criterios!.includes(i + 1) ? '✓ Logrado' : 'Por lograr'}: {x}</Letra>)}{f.comentario !== '' && <Letra>{f.comentario}</Letra>}</Hoja>) : <Vacio>Todavía no hay notas.</Vacio>}</Pantalla>
}
