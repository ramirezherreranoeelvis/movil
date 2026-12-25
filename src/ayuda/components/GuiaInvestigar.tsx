import { useState } from 'react'
import { View } from 'react-native'
import { Boton, Fila, Hoja, Letra } from '@/shared/components/Basicas'

/* Enseña a buscar. No busca por el alumno ni da la respuesta. */
export function GuiaInvestigar({ claves, preguntas, revisar }: { claves: string[]; preguntas: string[]; revisar: string[] }) {
  const [paso, setPaso] = useState(0)
  const PASOS: [titulo: string, puntos: string[]][] = [
    ...preguntas.length ? [['Divide tu pregunta', preguntas] as [string, string[]]] : [],
    ['Elige las palabras para buscar', [`No copies toda la pregunta. Busca con pocas palabras${claves.length ? `, por ejemplo: ${claves.join(' ')}` : ''}.`]],
    ['Empieza por fuentes confiables', [...revisar.length ? [`Tus documentos de clase: ${revisar.join('; ')}.`] : [], 'Tus libros del colegio y la biblioteca.', 'Páginas que terminan en .gob.pe (Estado) o .edu.pe (colegios y universidades).', 'Museos, institutos y enciclopedias.']],
    ['Revisa si puedes confiar', ['¿Dice quién lo escribió?', '¿Tiene fecha y es reciente?', '¿Explica con datos, o solo opina o quiere vender algo?']],
    ['Compara dos fuentes', ['Busca el mismo dato en otra página o libro. Si no coinciden, busca una tercera o pregúntale a tu docente.']],
    ['Escribe con tus palabras', ['No copies y pegues. Cuenta lo que entendiste y anota de dónde lo sacaste: el nombre de la página o del libro y la fecha en que lo viste.']],
  ]
  const [titulo, puntos] = PASOS[paso]
  return <Hoja><Letra clase="sub">Cómo buscar información confiable</Letra><Letra clase="chico">Paso {paso + 1} de {PASOS.length}</Letra><View accessibilityLiveRegion="polite" style={{ gap: 8 }}><Letra clase="fuerte">{titulo}</Letra>{puntos.map(p => <Letra key={p}>{puntos.length > 1 ? `• ${p}` : p}</Letra>)}</View>
    <Fila>{paso > 0 && <Boton texto="Anterior" alTocar={() => setPaso(paso - 1)} />}{paso + 1 < PASOS.length && <Boton texto="Siguiente" tono="pri" alTocar={() => setPaso(paso + 1)} />}</Fila></Hoja>
}
