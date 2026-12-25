import { useState } from 'react'
import { ListaArchivos } from '@/shared/components/Archivos'
import { Boton, Fila, Hoja, Letra } from '@/shared/components/Basicas'
import { Campo } from '@/shared/components/Campo'
import { ElegirNota, EstadoDeTarea, Etiqueta, LetraNota } from '@/shared/components/Piezas'
import type { Archivo, Nota } from '@/shared/tipos'
import type { Entrega } from '@/tareas/service/tareasService'

export type Calificar = (e: Entrega, cambio: { nota: Nota | null; comentario: string }) => void
/* Lo que entregó un alumno. Califica el docente: el sistema no pone notas. */
export function CardAlumno({ entrega: e, califica, alCalificar, alAbrirArchivo }: { entrega: Entrega; califica: boolean; alCalificar: Calificar; alAbrirArchivo: (a: Archivo) => void }) {
  const [comentario, setComentario] = useState(e.comentario), limpio = comentario.trim()
  return <Hoja><Letra clase="sub">{e.alumno.nombre}</Letra><Fila><EstadoDeTarea estado={e.estado} />{e.dispensada && <Etiqueta>No cuenta</Etiqueta>}{!califica && <LetraNota nota={e.nota} />}</Fila>
    {e.texto !== '' && <Letra selectable>{e.texto}</Letra>}<ListaArchivos archivos={e.archivos} alAbrir={alAbrirArchivo} />{e.marcadas > 0 && <Letra>Ejercicios bien: {e.bien} de {e.marcadas}</Letra>}
    {e.ejercicios.filter(x => x.ok === null).map((x, i) => <Letra key={i}><Letra clase="fuerte">{x.texto} </Letra>{x.respuesta}</Letra>)}
    {califica && e.entregado !== '' && <><ElegirNota alumno={e.alumno.nombre} nota={e.nota} alCambiar={nota => alCalificar(e, { nota, comentario: limpio })} /><Campo titulo="Comentario" value={comentario} onChangeText={setComentario} maxLength={200} />{limpio !== e.comentario && <Boton texto="Guardar comentario" alTocar={() => alCalificar(e, { nota: e.nota, comentario: limpio })} />}</>}</Hoja>
}
