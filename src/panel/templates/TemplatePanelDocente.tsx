import type { PanelDocente } from '@/panel/service/panelService'
import { Barras, Caja, Heroe } from '@/shared/components/Piezas'
import Pantalla from '@/shared/templates/Pantalla'
import { ClasesHoy, FilasPanel, ListaAyuda } from '../components/ListasPanel'

const PANEL: PanelDocente = { titulo: 'Hola, Carmen', dia: 'Martes, 3 de noviembre', mensaje: 'No tienes entregas por calificar.', boton: null, revisar: [], clases: [], entregas: [], ayuda: [] }
export default function TemplatePanelDocente({ panel: p = PANEL, alRecargar }: { panel?: PanelDocente; alRecargar?: () => Promise<void> }) {
  return <Pantalla alRecargar={alRecargar}><Heroe titulo={p.titulo} dia={p.dia} mensaje={p.mensaje} boton={p.boton} />
    <Caja titulo="Por calificar"><FilasPanel filas={p.revisar} vacio="No hay entregas por calificar." /></Caja><Caja titulo="Clases de hoy"><ClasesHoy clases={p.clases} /></Caja>
    <Caja titulo="Entregas de las últimas tareas"><Barras filas={p.entregas} /></Caja><Caja titulo="Alumnos que necesitan ayuda"><ListaAyuda alumnos={p.ayuda} /></Caja></Pantalla>
}
