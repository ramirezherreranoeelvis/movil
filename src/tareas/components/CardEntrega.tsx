import { useState } from 'react'
import type { ArchivoLocal } from '@/shared/archivos/archivosApi'
import { CampoArchivos, ListaArchivos } from '@/shared/components/Archivos'
import { Fila, Hoja, Letra } from '@/shared/components/Basicas'
import { Campo } from '@/shared/components/Campo'
import { Formulario } from '@/shared/components/Formulario'
import { EstadoDeTarea, Etiqueta, LetraNota } from '@/shared/components/Piezas'
import { ESCALA } from '@/shared/constantes'
import { primerNombre } from '@/shared/lib/texto'
import type { Archivo } from '@/shared/tipos'
import type { Entrega, Tarea } from '@/tareas/service/tareasService'

export type Entregar = (texto: string, archivos: ArchivoLocal[]) => Promise<string>
interface Props { tarea: Tarea; entrega: Entrega; esAlumno: boolean; alEntregar: Entregar; alAbrirArchivo: (a: Archivo) => void; alQuitarArchivo: (a: Archivo) => void }
export function CardEntrega({ tarea, entrega: e, esAlumno, alEntregar, alAbrirArchivo, alQuitarArchivo }: Props) {
  const [texto, setTexto] = useState(e.texto), [archivos, setArchivos] = useState<ArchivoLocal[]>([])
  const pideTrabajo = tarea.entrega !== 'ejercicios', conAgente = tarea.tema === 'lectura' ? 'las preguntas de la lectura' : 'los ejercicios del agente', editable = esAlumno && pideTrabajo && !e.nota
  const enviar = async () => { const mensaje = await alEntregar(texto.trim(), archivos); if (!mensaje) setArchivos([]); return mensaje }
  return <Hoja><Letra clase="sub">{esAlumno ? 'Tu entrega' : `Entrega de ${primerNombre(e.alumno.nombre)}`}</Letra><Fila><EstadoDeTarea estado={e.estado} /><LetraNota nota={e.nota} />{e.dispensada && <Etiqueta>Dispensada: no cuenta</Etiqueta>}</Fila>
    {e.nota && <Letra>{ESCALA[e.nota]}.</Letra>}{e.comentario !== '' && <Letra><Letra clase="fuerte">Comentario del docente: </Letra>{e.comentario}</Letra>}{!editable && e.texto !== '' && <Letra>{e.texto}</Letra>}
    <ListaArchivos archivos={e.archivos} alAbrir={alAbrirArchivo} alQuitar={editable ? alQuitarArchivo : undefined} />
    {editable && <Formulario enHoja={false} boton={e.entregado ? 'Volver a entregar' : 'Entregar'} alEnviar={enviar}><Campo titulo={e.texto ? 'Tu respuesta' : 'Escribe tu respuesta'} value={texto} onChangeText={setTexto} multiline maxLength={3000} /><Letra clase="fuerte">{e.archivos.length ? 'Agregar más archivos' : 'O sube tus archivos'}</Letra><CampoArchivos elegidos={archivos} alCambiar={setArchivos} /></Formulario>}
    {!pideTrabajo && !e.entregado && <Letra>{esAlumno ? `Se entrega sola cuando termines ${conAgente}.` : `Todavía no termina ${conAgente}.`}</Letra>}
    {tarea.entrega === 'ambos' && !e.entregado && <Letra clase="chico">Se marca como entregada cuando están tu trabajo y {conAgente}.</Letra>}</Hoja>
}
