import { View } from 'react-native'
import type { ListaCursos } from '@/cursos/service/cursosService'
import { Letra } from '@/shared/components/Basicas'
import { Cabecera, ElegirHijo, Vacio } from '@/shared/components/Piezas'
import { Selector } from '@/shared/components/Selector'
import { CURSOS } from '@/shared/datosPrueba'
import Pantalla from '@/shared/templates/Pantalla'
import type { Persona } from '@/shared/tipos'
import { CardCurso } from '../components/CardCurso'

const LISTA: ListaCursos = { anio: 2026, anios: [2026], grupos: [{ nombre: '', tarjetas: CURSOS.map(curso => ({ curso, detalle: curso.docente, pie: '✓ Al día', tono: 'listo' as const })) }] }
interface Props { lista?: ListaCursos; hijos?: Persona[]; hijo?: string; alElegirAnio?: (anio: number) => void; alElegirHijo?: (id: string) => void; alRecargar?: () => Promise<void> }
export default function TemplateCursos({ lista = LISTA, hijos = [], hijo = '', alElegirAnio = () => {}, alElegirHijo = () => {}, alRecargar }: Props) {
  return <Pantalla alRecargar={alRecargar}><Cabecera titulo="Cursos"><ElegirHijo hijos={hijos} elegido={hijo} alElegir={alElegirHijo} />{lista.anios.length > 1 && <Selector nombre="Año" opciones={lista.anios.map(a => ({ valor: String(a), texto: String(a) }))} elegido={String(lista.anio)} alElegir={a => alElegirAnio(Number(a))} />}</Cabecera>
    {lista.grupos.some(g => g.tarjetas.length) ? lista.grupos.map(g => <View key={g.nombre} style={{ gap: 12 }}>{g.nombre !== '' && <Letra clase="sub">{g.nombre}</Letra>}{g.tarjetas.map(t => <CardCurso key={t.curso.id} {...t} />)}</View>) : <Vacio>No hay cursos en {lista.anio}.</Vacio>}</Pantalla>
}
