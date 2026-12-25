import { useState } from 'react'
import { View } from 'react-native'
import type { Ayuda } from '@/ayuda/service/ayudaService'
import { Boton, Fila, Hoja, Letra } from '@/shared/components/Basicas'
import { C } from '@/shared/estilos/tema'

/* Un ejemplo parecido, resuelto paso a paso. Cada paso sale cuando el alumno lo pide. */
export function EjemploResuelto({ ayuda: a, practica }: { ayuda: Ayuda; practica: string }) {
  const [cual, setCual] = useState(0), [paso, setPaso] = useState(1), e = a.ejemplos[cual], ultimo = paso === 4
  const otro = () => { setCual((cual + 1) % a.ejemplos.length); setPaso(1) }
  return <Hoja><Letra clase="sub">{e ? 'Mira cómo se resuelve una parecida' : 'Cómo resolverla'}</Letra>
    {e ? <><Letra clase="fuerte">{e.pregunta}</Letra><View accessibilityLiveRegion="polite" style={{ gap: 10 }}><Paso n={1} titulo="Mira qué te piden." texto={`Aquí piden ${e.pide}.`} />{paso > 1 && <Paso n={2} titulo="Busca la frase que habla de eso." texto={`Está en ${e.origen}.`} />}
      {paso > 2 && <><Paso n={3} titulo="Lee la frase completa." /><View style={{ borderLeftWidth: 4, borderLeftColor: C.accion, paddingLeft: 12 }}><Letra>{e.frase.split(e.respuesta).flatMap((t, i) => i ? [<Letra key={i} style={{ backgroundColor: C.amarillo }}>{e.respuesta}</Letra>, t] : [t])}</Letra></View></>}
      {paso > 3 && <Paso n={4} titulo="Responde con ese dato." texto={`La respuesta es: ${e.respuesta}.`} />}</View>
      <Fila>{!ultimo && <Boton texto="Siguiente paso" tono="pri" alTocar={() => setPaso(paso + 1)} />}{ultimo && a.ejemplos.length > 1 && <Boton texto="Ver otro ejemplo" alTocar={otro} />}{ultimo && <Boton texto="Practicar más" a={practica} />}</Fila></>
      : <><Letra>En los documentos de clase no encontré un ejemplo parecido. Estos pasos te sirven igual:</Letra>{['Subraya en la pregunta qué te piden.', 'Busca en tus documentos la parte que habla de eso.', 'Lee la oración completa, no solo una palabra.', 'Responde con tus palabras y revisa que contestes lo que te piden.'].map((t, i) => <Letra key={t}>{i + 1}. {t}</Letra>)}</>}
    {(!e || ultimo) && <Letra><Letra clase="fuerte">Ahora tú. </Letra>{a.revisar.length ? `Para tu pregunta, revisa: ${a.revisar.join('; ')}.` : 'Tu pregunta no aparece en los documentos de clase. Si te trabas, pregúntale a tu docente.'}</Letra>}</Hoja>
}
const Paso = ({ n, titulo, texto = '' }: { n: number; titulo: string; texto?: string }) => <Letra>{n}. <Letra clase="fuerte">{titulo}</Letra> {texto}</Letra>
