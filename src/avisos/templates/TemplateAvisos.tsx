import type { Aviso } from '@/avisos/service/avisosService'
import { Boton } from '@/shared/components/Basicas'
import { Cabecera, Vacio } from '@/shared/components/Piezas'
import Pantalla from '@/shared/templates/Pantalla'
import { CardAviso } from '../components/CardAviso'

const AVISOS: Aviso[] = [{ id: 'v1', de: 'Rosa Medina Torres', fecha: '2026-11-02', titulo: 'Reunión de padres', texto: 'Los esperamos el viernes a las 5 de la tarde.', enlace: '', leido: false, reportes: [] }]
export default function TemplateAvisos({ avisos = AVISOS, alLeer = () => {}, alLeerTodo = () => {}, alRecargar }: { avisos?: Aviso[]; alLeer?: (a: Aviso) => void; alLeerTodo?: () => void; alRecargar?: () => Promise<void> }) {
  return <Pantalla alRecargar={alRecargar}><Cabecera titulo="Notificaciones">{avisos.some(a => !a.leido) && <Boton texto="Marcar todo como leído" alTocar={alLeerTodo} />}</Cabecera>{avisos.length ? avisos.map(a => <CardAviso key={a.id} aviso={a} alLeer={alLeer} />) : <Vacio>No tienes notificaciones.</Vacio>}</Pantalla>
}
