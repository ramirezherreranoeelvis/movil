import type { ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'
import type { Material } from '@/sesiones/service/sesionesService'
import { ListaArchivos } from '@/shared/components/Archivos'
import { Boton, Fila, Hoja, Letra } from '@/shared/components/Basicas'
import { Icono } from '@/shared/components/Icono'
import { EstadoDeTarea, LetraNota } from '@/shared/components/Piezas'
import { C } from '@/shared/estilos/tema'
import { fechaCorta } from '@/shared/lib/fechas'
import type { Archivo } from '@/shared/tipos'

export function MaterialCard({ material: m, familia, alAbrirArchivo }: { material: Material; familia: boolean; alAbrirArchivo: (a: Archivo) => void }) {
  const { titulo, sub, cuerpo } = contenido(m, familia, alAbrirArchivo)
  return <Hoja><View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}><View style={e.icono}><Icono nombre={m.tipo} color={C.accion} /></View><View style={{ flex: 1 }}><Letra clase="sub">{titulo}</Letra><Letra clase="chico">{sub}</Letra></View></View>{cuerpo}</Hoja>
}
function contenido(m: Material, familia: boolean, alAbrir: (a: Archivo) => void): { titulo: string; sub: string; cuerpo: ReactNode } {
  if (m.tipo === 'nota') return { titulo: 'Nota', sub: fechaCorta(m.fecha), cuerpo: <Letra selectable>{m.texto}</Letra> }
  if (m.tipo === 'archivo') return { titulo: 'Archivos', sub: fechaCorta(m.fecha), cuerpo: <ListaArchivos archivos={m.archivos} alAbrir={alAbrir} /> }
  if (m.tipo === 'calificacion') return { titulo: m.titulo, sub: familia ? 'Nota directa' : m.publicado ? 'Notas publicadas' : 'Borrador: los alumnos aún no la ven', cuerpo: familia ? <><Fila>{m.nota ? <LetraNota nota={m.nota} /> : <Letra>Sin nota</Letra>}</Fila><Boton a={`/calificacion/${m.id}`} texto="Ver detalle" /></> : null }
  return {
    titulo: m.titulo, sub: `Tarea ${m.tarea?.conNota ? 'con nota' : 'sin nota'}, hasta el ${fechaCorta(m.tarea?.vence ?? m.fecha)}`,
    cuerpo: <><Fila>{familia ? <>{m.estado && <EstadoDeTarea estado={m.estado} />}<LetraNota nota={m.nota} /></> : <Letra>Entregaron {m.tarea?.entregaron} de {m.tarea?.total}</Letra>}</Fila><Boton a={`/tarea/${m.id}`} texto="Abrir la tarea" tono="pri" /></>,
  }
}
const e = StyleSheet.create({ icono: { width: 46, height: 46, borderRadius: 14, backgroundColor: C.claro, alignItems: 'center', justifyContent: 'center' } })
