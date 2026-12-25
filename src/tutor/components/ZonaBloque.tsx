import { useState } from 'react'
import { Pressable, View } from 'react-native'
import { Boton, Hoja, Letra } from '@/shared/components/Basicas'
import { TIPOS_RECURSO } from '@/shared/constantes'
import { C } from '@/shared/estilos/tema'
import type { Ejercicio } from '@/shared/tipos'
import { NOMBRE_VISTA } from '@/tutor/service/explicacionService'
import type { Bloque, Recurso } from '@/tutor/service/tutorTipos'
import { FormulaALaVista, FormulaCorta } from './CuadroFormula'
import { Dibujo } from './Dibujo'
import { Lectura, Texto } from './Texto'

/* El docente escribe 3/4 y el alumno la ve dibujada. */
const conFracciones = (t: string) => t.replace(/(^|[^\d/[])(\d{1,2})\/(\d{1,2})(?![\d/\]])/g, '$1[[$2/$3]]')
/* Se abre solo si el alumno quiere, para no llenar la pantalla de texto. */
function RecursoDelDocente({ recurso: r }: { recurso: Recurso }) {
  const [ver, setVer] = useState(false)
  return <View style={{ gap: 8 }}><Pressable accessibilityRole="button" accessibilityState={{ expanded: ver }} onPress={() => setVer(!ver)}><Letra clase="fuerte">{ver ? '−' : '+'} {r.titulo}</Letra><Letra clase="chico">{TIPOS_RECURSO[r.tipo]} de tu docente</Letra></Pressable>{ver && conFracciones(r.contenido).split('\n').filter(Boolean).map((t, i) => <Texto key={i}>{t}</Texto>)}</View>
}
function Resultado({ lista, repasar, libre, alVolver, alRepetir }: { lista: Ejercicio[]; repasar: Recurso[]; libre: boolean; alVolver: () => void; alRepetir: () => void }) {
  return <><Letra clase="sub">Resolviste bien {lista.filter(x => x.ok).length} de {lista.length}</Letra>{lista.map((x, i) => <View key={i} style={{ borderTopWidth: 1, borderTopColor: C.linea, paddingTop: 8 }}><Letra>{x.texto}</Letra><Letra clase="fuerte" color={x.ok ? C.bien : C.mal}>{x.ok ? x.intentos > 1 ? 'Bien, al segundo intento' : 'Bien' : 'Por repasar'}</Letra></View>)}
    {repasar.length > 0 && <><Letra clase="sub">Para repasar</Letra>{repasar.map(r => <RecursoDelDocente key={r.id} recurso={r} />)}</>}<Letra clase="chico">{libre ? 'Es práctica: no lleva nota y no se guarda.' : 'Tu docente puede ver este resultado.'}</Letra><Boton tono="pri" texto={libre ? 'Volver' : 'Volver a la tarea'} alTocar={alVolver} /><Boton texto="Resolver otros ejercicios" alTocar={alRepetir} /></>
}
interface Props { bloque: Exclude<Bloque, { tipo: 'guia' | 'practica' }>; alGuia: () => void; alVolver: () => void; alRepetir: () => void }
export function ZonaBloque({ bloque: b, alGuia, alVolver, alRepetir }: Props) {
  return <Hoja style={b.tipo === 'pista' && { backgroundColor: C.ojoF }}>{b.tipo === 'pista' && <><Letra clase="sub">Pista</Letra><Lectura>{b.texto}</Lectura></>}{b.tipo === 'formula' && <FormulaALaVista formula={b.formula} />}
    {b.tipo === 'dibujo' && <><Letra clase="sub">{NOMBRE_VISTA[b.vista]}</Letra><Dibujo vista={b.vista} datos={b.datos} /><FormulaCorta titulo="Fórmula que uso" lineas={b.formula.lineas} /><Lectura>{b.explicacion}</Lectura><Boton texto="Ver paso a paso" tono="pri" alTocar={alGuia} /></>}
    {b.tipo === 'recurso' && <RecursoDelDocente recurso={b.recurso} />}{b.tipo === 'documento' && <><Letra clase="sub">Preguntaste: {b.duda}</Letra>{b.explicacion && <Letra>{b.explicacion}</Letra>}{b.frases.map(f => <View key={f.frase} style={{ borderLeftWidth: 4, borderLeftColor: C.accion, paddingLeft: 12 }}><Letra>«{f.frase}»</Letra><Letra clase="chico">{f.origen}</Letra></View>)}</>}
    {b.tipo === 'fin' && <Resultado lista={b.lista} repasar={b.repasar} libre={b.libre} alVolver={alVolver} alRepetir={alRepetir} />}</Hoja>
}
