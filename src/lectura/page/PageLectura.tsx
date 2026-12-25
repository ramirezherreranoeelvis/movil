import { useLocalSearchParams } from 'expo-router'
import { lecturaManager } from '@/lectura/manager/lecturaManager'
import { useAgente } from '@/shared/hooks/useAgente'
import { useCarga } from '@/shared/hooks/useCarga'
import { useSesion } from '@/shared/hooks/useSesion'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import TemplateLectura from '../templates/TemplateLectura'

export default function PageLectura() {
  const { tareaId } = useLocalSearchParams<{ tareaId: string }>(), { perfil } = useSesion()
  const { datos, error, recargar } = useCarga(() => lecturaManager.abrir(tareaId, perfil), [tareaId, perfil.id])
  const { estado, prueba, pensando, actuar, volver } = useAgente(tareaId, datos?.inicio, lecturaManager)
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  if (!estado) return <TemplateNoEncontrado />
  return <TemplateLectura titulo={datos.titulo ?? ''} prueba={prueba} pensando={pensando} estado={estado} alActuar={actuar} alVolver={volver} />
}
