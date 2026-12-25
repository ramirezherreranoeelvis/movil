import { useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { practicaManager } from '@/lectura/manager/practicaManager'
import type { EstadoPractica } from '@/lectura/service/practicaService'
import { useCarga } from '@/shared/hooks/useCarga'
import { useConsulta } from '@/shared/hooks/useConsulta'
import TemplateCarga from '@/shared/templates/TemplateCarga'
import TemplateNoEncontrado from '@/shared/templates/TemplateNoEncontrado'
import TemplatePractica from '../templates/TemplatePractica'

export default function PagePractica() {
  const { cursoId, semana } = useLocalSearchParams<{ cursoId: string; semana: string }>(), { datos, error, recargar } = useCarga(() => practicaManager.abrir(cursoId, Number(semana) || 0), [cursoId, semana])
  const [propio, setPropio] = useState<{ inicio: EstadoPractica; estado: EstadoPractica } | null>(null), { pensando, consultarSi } = useConsulta()
  if (!datos) return <TemplateCarga error={error} alReintentar={recargar} />
  if (!datos.curso) return <TemplateNoEncontrado />
  const { inicio } = datos, estado = propio && propio.inicio === inicio ? propio.estado : inicio
  return <TemplatePractica curso={datos.curso} semana={Number(semana)} sesion={`/curso/${cursoId}/sesion/${semana}`} documentos={datos.documentos} temas={datos.temas} estado={estado} pensando={pensando}
    alActuar={a => { if (inicio && estado && !pensando) consultarSi(practicaManager.avanzar(estado, a), practicaManager.consultar, nuevo => setPropio({ inicio, estado: nuevo })) }} />
}
