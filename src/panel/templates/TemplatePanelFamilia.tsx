import type { PanelFamilia } from '@/panel/service/panelService'
import { Barras, Caja, ElegirHijo, Heroe } from '@/shared/components/Piezas'
import Pantalla from '@/shared/templates/Pantalla'
import type { Persona } from '@/shared/tipos'
import { ClasesHoy, FilasPanel } from '../components/ListasPanel'

const PANEL: PanelFamilia = {
  titulo: 'Hola, Mateo', dia: 'Martes, 3 de noviembre', mensaje: 'Lo siguiente es «Halla el valor de x», de Matemática.', boton: { a: '/tarea/t1', texto: 'Empezar ahora' }, padre: false,
  tareas: [{ id: 't1', enlace: '/tarea/t1', curso: 'Matemática', titulo: 'Halla el valor de x', detalle: 'Matemática, hasta el 6 nov.', estado: 'pendiente' }],
  clases: [{ id: 'h1', inicio: '08:00', fin: '09:30', curso: 'Comunicación', texto: 'Comunicación', enlace: '/curso/com6' }], avance: [], notas: [],
}
interface Props { panel?: PanelFamilia; hijos?: Persona[]; hijo?: string; alElegirHijo?: (id: string) => void; alRecargar?: () => Promise<void> }
export default function TemplatePanelFamilia({ panel: p = PANEL, hijos = [], hijo = '', alElegirHijo = () => {}, alRecargar }: Props) {
  return <Pantalla alRecargar={alRecargar}><Heroe titulo={p.titulo} dia={p.dia} mensaje={p.mensaje} boton={p.boton} /><ElegirHijo hijos={hijos} elegido={hijo} alElegir={alElegirHijo} />
    <Caja titulo={p.padre ? 'Tareas sin entregar' : 'Por entregar'}><FilasPanel filas={p.tareas} vacio="No hay tareas por entregar." /></Caja><Caja titulo="Clases de hoy"><ClasesHoy clases={p.clases} /></Caja>
    <Caja titulo="Últimas notas"><FilasPanel filas={p.notas} vacio="Todavía no hay notas." /></Caja><Caja titulo="Tareas entregadas por curso"><Barras filas={p.avance} /></Caja></Pantalla>
}
