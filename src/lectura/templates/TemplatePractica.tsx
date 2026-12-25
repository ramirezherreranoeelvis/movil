import { PRACTICA } from '@/lectura/lecturaPrueba'
import type { Accion } from '@/lectura/service/lecturaTipos'
import type { EstadoPractica } from '@/lectura/service/practicaService'
import { Agente, BUSCANDO, Preguntar } from '@/shared/components/Agente'
import { Boton } from '@/shared/components/Basicas'
import { Caja, CabeceraCurso, Vacio } from '@/shared/components/Piezas'
import { TEMAS_MATE } from '@/shared/constantes'
import Pantalla from '@/shared/templates/Pantalla'
import type { TemaMate } from '@/shared/tipos'
import { AyudaLectura } from '../components/AyudaLectura'
import { PreguntaLectura } from '../components/PreguntaLectura'
import { PanelLectura } from '../components/TextoLectura'

interface Props { curso?: string; semana?: number; sesion?: string; documentos?: number; temas?: TemaMate[]; estado?: EstadoPractica | null; pensando?: boolean; alActuar?: (a: Accion) => void }
export default function TemplatePractica({ curso = 'Matemática', semana = 30, sesion = '/', documentos = 1, temas = ['ecuacion'], estado = PRACTICA, pensando = false, alActuar = () => {} }: Props) {
  const e = estado?.lectura, pregunta = e?.pregunta
  return <Pantalla><CabeceraCurso curso={curso} titulo="Practicar con el agente" sub="Sale de los documentos de esta sesión y de las anteriores. No lleva nota." volver={{ a: sesion, texto: `Sesión ${semana}` }} />
    {temas.length > 0 && <Caja titulo="Ejercicios de los temas que vieron">{temas.map(t => <Boton key={t} a={`${sesion}/practica/${t}`} texto={TEMAS_MATE[t]} />)}</Caja>}
    {e && pregunta ? <><Agente mensaje={pensando ? BUSCANDO : e.mensaje} tono={pensando ? '' : e.tono} /><AyudaLectura ayuda={e.ayuda} alCerrar={() => alActuar({ tipo: 'cerrarAyuda' })} />
      <PreguntaLectura key={e.escena} pregunta={pregunta} orden={e.orden} resuelto={e.resuelto} acerto={e.resuelto && e.tono === 'bien'} alResponder={opcion => alActuar({ tipo: 'responder', opcion })} alSiguiente={() => alActuar({ tipo: 'siguiente' })} />
      <Preguntar ejemplo="¿quién…?, ¿cuándo…?" inerte={pensando} alPreguntar={texto => alActuar({ tipo: 'preguntar', texto })}>{!e.resuelto && <><Boton texto="Necesito ayuda" alTocar={() => alActuar({ tipo: 'ayuda' })} /><Boton texto="Otra pregunta" alTocar={() => alActuar({ tipo: 'siguiente' })} /></>}</Preguntar>
      {e.conTexto && <PanelLectura texto={e.config.texto} partes={e.config.partes} ayuda={e.ayuda} />}</>
      : !temas.length && <Vacio>{documentos ? 'En los documentos de estas sesiones no hay nada que el agente pueda preguntar.' : 'Todavía no hay documentos que el agente pueda leer en esta sesión ni en las anteriores.'}</Vacio>}</Pantalla>
}
