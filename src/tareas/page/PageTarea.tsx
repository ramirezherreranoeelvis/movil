import { useLocalSearchParams } from 'expo-router'
import { useAvisar } from '@/shared/hooks/useAvisar'
import { usePantalla } from '@/shared/hooks/usePantalla'
import { useSesion } from '@/shared/hooks/useSesion'
import { useVisor } from '@/shared/hooks/useVisor'
import { intentar } from '@/shared/lib/intentar'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import { tareasManager } from '@/tareas/manager/tareasManager'
import type { Entregar } from '../components/CardEntrega'
import TemplateTareaDocente from '../templates/TemplateTareaDocente'
import TemplateTareaFamilia from '../templates/TemplateTareaFamilia'

export default function PageTarea() {
  const { tareaId } = useLocalSearchParams<{ tareaId: string }>(), { perfil, alumno } = useSesion(), avisar = useAvisar(), abrir = useVisor()
  const { datos, error, recargar } = usePantalla(() => tareasManager.obtener(tareaId, perfil.rol, alumno), [tareaId, perfil.rol, alumno?.id])
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  const { tarea, entregas, dudas } = datos
  if (!tarea) return <TemplateNoEncontrado />

  /* Hace algo, vuelve a leer la tarea y muestra el resultado al pie. */
  const hacer = async (accion: () => Promise<string>) => { let listo = ''; const mensaje = await intentar(async () => { listo = await accion() }); await recargar(); avisar(mensaje || listo, Boolean(mensaje)) }
  if (perfil.rol === 'docente' || perfil.rol === 'director') return <TemplateTareaDocente tarea={tarea} entregas={entregas} dueno={tarea.curso.docenteId === perfil.id} alAbrirArchivo={a => void abrir(a)} alRecargar={recargar}
    alCalificar={(e, cambio) => void hacer(async () => { await tareasManager.calificar(tareaId, e.alumno.id, cambio); return cambio.nota === e.nota ? 'Comentario guardado.' : 'Nota guardada.' })} />

  if (!entregas.length) return <TemplateNoEncontrado />
  /* El manager recibe archivos del navegador. Los del teléfono traen lo mismo que él usa: nombre y tamaño. */
  const entregar: Entregar = (texto, archivos) => intentar(async () => { const lista = await tareasManager.entregar(tareaId, texto, archivos as unknown as File[]); await recargar(); avisar(lista ? 'Tarea entregada.' : 'Guardado. Te faltan los ejercicios del agente.') })
  return <TemplateTareaFamilia tarea={tarea} entrega={entregas[0]} dudas={dudas} esAlumno={perfil.rol === 'alumno'} alEntregar={entregar} alAbrirArchivo={a => void abrir(a)} alRecargar={recargar}
    alQuitarArchivo={a => void hacer(async () => { await tareasManager.quitarArchivo(a); return 'Archivo quitado.' })} />
}
