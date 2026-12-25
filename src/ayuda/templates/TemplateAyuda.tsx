import { useState } from 'react'
import { AYUDA } from '@/ayuda/ayudaPrueba'
import type { Ayuda } from '@/ayuda/service/ayudaService'
import { Boton, Enlace, Letra } from '@/shared/components/Basicas'
import { Caja, CabeceraCurso } from '@/shared/components/Piezas'
import Pantalla from '@/shared/templates/Pantalla'
import { EjemploResuelto } from '../components/EjemploResuelto'
import { GuiaInvestigar } from '../components/GuiaInvestigar'

interface Props { curso?: string; titulo?: string; volver?: string; practica?: string; ayuda?: Ayuda }
export default function TemplateAyuda({ curso = 'Personal Social', titulo = 'Exploradores del Perú', volver = '/', practica = '/', ayuda: a = AYUDA }: Props) {
  const [tipo, setTipo] = useState(a.pregunta.tipo)
  return <Pantalla><CabeceraCurso curso={curso} titulo="Ayuda del agente" sub="El agente te enseña cómo. La respuesta la pones tú." volver={{ a: volver, texto: titulo }} />
    <Caja titulo="Tu pregunta"><Letra clase="fuerte">{a.pregunta.texto}</Letra>{tipo === 'elegir' ? <><Letra>¿Qué ayuda necesitas?</Letra><Boton texto="Ver un ejemplo" alTocar={() => setTipo('resolver')} /><Boton texto="Aprender a buscar información" alTocar={() => setTipo('investigar')} /></>
      : <Enlace texto={tipo === 'resolver' ? 'Mejor quiero aprender a buscar información' : 'Mejor quiero ver un ejemplo'} alTocar={() => setTipo(tipo === 'resolver' ? 'investigar' : 'resolver')} />}</Caja>
    {tipo === 'resolver' && <EjemploResuelto ayuda={a} practica={practica} />}{tipo === 'investigar' && <GuiaInvestigar claves={a.claves} preguntas={a.preguntas} revisar={a.revisar} />}</Pantalla>
}
