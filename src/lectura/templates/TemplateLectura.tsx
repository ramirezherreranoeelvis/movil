import { ESTADO } from '@/lectura/lecturaPrueba'
import { RESPUESTA_MAX } from '@/lectura/service/lecturaService'
import type { Accion, EstadoLectura } from '@/lectura/service/lecturaTipos'
import { Agente, BarraEtapas, BUSCANDO, PieEtapa, Preguntar } from '@/shared/components/Agente'
import { Boton, Enlace, Letra } from '@/shared/components/Basicas'
import { ETAPAS_LECTURA } from '@/shared/constantes'
import Pantalla from '@/shared/templates/Pantalla'
import { AyudaLectura, ResultadoLectura } from '../components/AyudaLectura'
import { PreguntaAbierta, PreguntaLectura } from '../components/PreguntaLectura'
import { LeerPorPartes, PanelLectura } from '../components/TextoLectura'

interface Props { titulo?: string; prueba?: boolean; pensando?: boolean; estado?: EstadoLectura; alActuar?: (a: Accion) => void; alVolver?: () => void }
export default function TemplateLectura({ titulo = 'Lee sobre los chasquis', prueba = true, pensando = false, estado: e = ESTADO, alActuar = () => {}, alVolver = () => {} }: Props) {
  const { etapa, etapas, ayuda, pregunta, config } = e, hecho = etapas[etapa - 1] === 'hecho', fin = etapa === 4 && !pregunta
  return <Pantalla inicio={etapa}><Enlace texto="← Volver a la tarea" alTocar={alVolver} /><Letra clase="titulo">{titulo}</Letra>{prueba && <Letra clase="chico">Estás viendo la lectura como la ve un alumno. Nada de lo que hagas aquí se guarda.</Letra>}
    <BarraEtapas nombres={ETAPAS_LECTURA} etapa={etapa} etapas={etapas} alElegir={k => alActuar({ tipo: 'etapa', etapa: k })} /><Agente mensaje={pensando ? BUSCANDO : e.mensaje} tono={pensando ? '' : e.tono} />
    <AyudaLectura ayuda={ayuda} alDerivar={() => alActuar({ tipo: 'derivar' })} alCerrar={() => alActuar({ tipo: 'cerrarAyuda' })} />
    {etapa === 1 && <LeerPorPartes texto={config.texto} partes={config.partes} actual={e.parte} terminada={hecho} alIr={parte => alActuar({ tipo: 'parte', parte })} alTerminar={() => alActuar({ tipo: 'terminarLectura' })} />}
    {pregunta && (pregunta.abierta ? <PreguntaAbierta key={e.escena} pregunta={pregunta} resuelto={e.resuelto} maximo={RESPUESTA_MAX} alEscribir={texto => alActuar({ tipo: 'escribir', texto })} alSiguiente={() => alActuar({ tipo: 'siguiente' })} />
      : <PreguntaLectura key={e.escena} pregunta={pregunta} orden={e.orden} resuelto={e.resuelto} acerto={e.resuelto && e.tono === 'bien'} alResponder={opcion => alActuar({ tipo: 'responder', opcion })} alSiguiente={() => alActuar({ tipo: 'siguiente' })} />)}
    {fin && <ResultadoLectura estado={e} alVolver={alVolver} alRepetir={() => alActuar({ tipo: 'repetir' })} />}
    {!fin && <Preguntar ejemplo="¿quién…?, ¿cuándo…?" inerte={pensando} alPreguntar={texto => alActuar({ tipo: 'preguntar', texto })}>{!e.resuelto && <Boton texto="Necesito ayuda" alTocar={() => alActuar({ tipo: 'ayuda' })} />}{etapa === 4 && <Boton texto={e.conTexto ? 'Ocultar la lectura' : 'Mirar la lectura'} alTocar={() => alActuar({ tipo: 'verTexto' })} />}</Preguntar>}
    <PieEtapa nombres={ETAPAS_LECTURA} etapa={etapa} hecho={hecho} alElegir={k => alActuar({ tipo: 'etapa', etapa: k })} otro="Otra pregunta" alOtro={etapa === 1 ? undefined : () => alActuar({ tipo: 'siguiente' })} />
    {pregunta && e.conTexto && <PanelLectura texto={config.texto} partes={config.partes} ayuda={ayuda} />}</Pantalla>
}
