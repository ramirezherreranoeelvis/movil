import type { PanelDirector } from '@/panel/service/panelService'
import { Barras, Caja, Heroe } from '@/shared/components/Piezas'
import { Selector } from '@/shared/components/Selector'
import Pantalla from '@/shared/templates/Pantalla'
import { ListaAyuda } from '../components/ListasPanel'

const PANEL: PanelDirector = { titulo: 'Hola, Elena', dia: 'Martes, 3 de noviembre', mensaje: 'Hay 8 alumnos con acceso.', boton: null, secciones: [], seccion: '', avance: [], accesos: [], notas: [], ayuda: [] }
export default function TemplatePanelDirector({ panel: p = PANEL, alElegirSeccion = () => {}, alRecargar }: { panel?: PanelDirector; alElegirSeccion?: (id: string) => void; alRecargar?: () => Promise<void> }) {
  return <Pantalla alRecargar={alRecargar}><Heroe titulo={p.titulo} dia={p.dia} mensaje={p.mensaje} boton={p.boton} />{p.secciones.length > 1 && <Selector nombre="Sección" opciones={p.secciones.map(s => ({ valor: s.id, texto: s.nombre }))} elegido={p.seccion} alElegir={alElegirSeccion} />}
    <Caja titulo="Tareas entregadas por curso"><Barras filas={p.avance} /></Caja><Caja titulo="Notas de la sección"><Barras filas={p.notas} /></Caja><Caja titulo="Alumnos que necesitan ayuda"><ListaAyuda alumnos={p.ayuda} /></Caja></Pantalla>
}
