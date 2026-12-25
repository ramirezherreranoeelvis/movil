import { useState } from 'react'
import { Agente, BarraEtapas, BUSCANDO, PieEtapa, Preguntar } from '@/shared/components/Agente'
import { Boton, Enlace, Letra } from '@/shared/components/Basicas'
import { ETAPAS } from '@/shared/constantes'
import Pantalla from '@/shared/templates/Pantalla'
import type { Accion, EstadoTutor } from '@/tutor/service/tutorTipos'
import { ESTADO } from '@/tutor/tutorPrueba'
import { Ejercicio } from '../components/Ejercicio'
import { GuiaPasos } from '../components/GuiaPasos'
import { ZonaBloque } from '../components/ZonaBloque'

interface Props { titulo?: string; prueba?: boolean; aviso?: string; pensando?: boolean; estado?: EstadoTutor; alActuar?: (a: Accion) => void; alVolver?: () => void }
export default function TemplateTutor({ titulo = 'Halla el valor de x', prueba = true, aviso = '', pensando = false, estado = ESTADO, alActuar = () => {}, alVolver = () => {} }: Props) {
  const { escena, etapa, etapas, config } = estado, [abierto, setAbierto] = useState<{ escena: number; paso: number | null } | null>(null)
  /* Una escena con guía empieza siempre en el primer paso. */
  const paso = abierto?.escena === escena.id ? abierto.paso : 0, enfocar = (p: number | null) => setAbierto({ escena: escena.id, paso: p })
  return <Pantalla inicio={etapa}><Enlace texto={config.libre ? '← Volver' : '← Volver a la tarea'} alTocar={alVolver} /><Letra clase="titulo">{titulo}</Letra>{prueba && <Letra clase="chico">Estás viendo el tutorial como lo ve un alumno. Nada de lo que hagas aquí se guarda.</Letra>}{aviso !== '' && <Letra clase="chico">{aviso}</Letra>}
    <BarraEtapas nombres={ETAPAS} etapa={etapa} etapas={etapas} alElegir={k => alActuar({ tipo: 'etapa', etapa: k })} /><Agente mensaje={pensando ? BUSCANDO : escena.mensaje} tono={pensando ? '' : escena.tono} />
    {escena.bloques.map((b, i) => { const clave = `${escena.id}-${i}`
      return b.tipo === 'practica' ? <Ejercicio key={clave} practica={b.practica} resuelto={estado.resuelto} alResponder={respuesta => alActuar({ tipo: 'responder', respuesta })} alSiguiente={() => alActuar({ tipo: 'siguiente' })} />
        : b.tipo === 'guia' ? <GuiaPasos key={clave} guia={b.guia} paso={paso} alEnfocar={enfocar} alSalir={completa => { enfocar(null); if (completa) alActuar({ tipo: 'guiaCompleta' }) }} alMirar={que => alActuar({ tipo: 'mirar', que })} />
          : <ZonaBloque key={clave} bloque={b} alGuia={() => alActuar({ tipo: 'guia' })} alVolver={alVolver} alRepetir={() => alActuar({ tipo: 'repetirEjercicios' })} /> })}
    <Preguntar ejemplo={config.tema === 'ecuacion' ? '¿qué es una ecuación?' : '¿qué es el denominador?'} inerte={pensando} alPreguntar={texto => alActuar({ tipo: 'preguntar', texto })}>{!escena.bloques.some(b => b.tipo === 'guia' || b.tipo === 'dibujo' || b.tipo === 'fin') && <Boton texto="Ver paso a paso" alTocar={() => alActuar({ tipo: 'guia' })} />}</Preguntar>
    <PieEtapa nombres={ETAPAS} etapa={etapa} hecho={etapas[etapa - 1] === 'hecho'} alOtro={() => alActuar({ tipo: 'otro' })} alElegir={k => alActuar({ tipo: 'etapa', etapa: k })} /></Pantalla>
}
