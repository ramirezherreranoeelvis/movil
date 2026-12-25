import { useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { Boton, Fila, Hoja, Letra } from '@/shared/components/Basicas'
import { C } from '@/shared/estilos/tema'
import { REGLAS } from '@/tutor/service/explicacionService'
import { piezasDe } from '@/tutor/service/guiaService'
import type { ClaveRegla, Cuenta, Formula, Guia } from '@/tutor/service/tutorTipos'
import { FormulaCompleta, FormulaCorta, MismaCosa } from './CuadroFormula'
import { Dibujo } from './Dibujo'
import { Pizarra } from './Pizarra'
import { Lectura, Texto } from './Texto'

function ContenidoPaso({ cuentas, primero, formula, regla, alAbrirRegla }: { cuentas: Cuenta[]; primero: boolean; formula: Formula; regla: ClaveRegla | null; alAbrirRegla: (r: ClaveRegla) => void }) {
  const reglas = [...new Set(cuentas.flatMap(c => c.regla ?? []))]
  return <>{cuentas.length > 1 ? <><Letra>Puedo hacer estos dos <Letra clase="fuerte">a la vez</Letra>, porque ninguno necesita al otro.</Letra>{cuentas.map(c => <View key={c.foco} style={{ gap: 4 }}><Letra clase="fuerte" color={C.accion}>{c.lugar}</Letra><Lectura>{c.texto}</Lectura></View>)}</>
    : <><Lectura>{cuentas[0].texto}</Lectura>{cuentas[0].misma && <MismaCosa n={cuentas[0].misma} />}</>}
    {reglas.map(r => <View key={r} style={{ gap: 8 }}><Pressable accessibilityRole="button" accessibilityState={{ expanded: r === regla }} style={e.etiqueta} onPress={() => alAbrirRegla(r)}><Letra clase="fuerte">Sirve siempre: </Letra><Letra style={{ flexShrink: 1 }}>{REGLAS[r].nombre}</Letra></Pressable>{r === regla && <Regla clave={r} />}</View>)}
    {primero && <FormulaCompleta formula={formula} />}{cuentas.map(c => c.recuerda && <FormulaCorta key={c.foco} titulo={c.recuerda === 'despeje' ? 'Todo lo que hice, en una fórmula' : 'Aquí uso la fórmula'} lineas={formula[c.recuerda]} />)}</>
}
/* Una idea que sirve en cualquier problema, no solo en este. */
function Regla({ clave }: { clave: ClaveRegla }) {
  const r = REGLAS[clave]
  return <View style={e.regla}><Letra clase="fuerte">{r.regla}</Letra><Letra>{r.cuando}</Letra>{r.ejemplos.map(x => <Texto key={x}>{x}</Texto>)}<Letra><Letra clase="fuerte">Ojo: </Letra>{r.ojo}</Letra></View>
}

interface Props { guia: Guia; paso: number | null; alEnfocar: (paso: number) => void; alSalir: (completa: boolean) => void; alMirar: (que: string) => void }
export function GuiaPasos({ guia, paso, alEnfocar, alSalir, alMirar }: Props) {
  const [regla, setRegla] = useState<ClaveRegla | null>(null), [nube, setNube] = useState(''), pieza = piezasDe(guia).find(p => p.id === nube), total = guia.pasos.length
  const irA = (k: number) => { setRegla(null); setNube(''); alEnfocar(k) }, salir = (completa: boolean) => { setRegla(null); setNube(''); alSalir(completa) }
  const abrirRegla = (r: ClaveRegla) => { if (r === regla) { setRegla(null); return } setRegla(r); alMirar(`Abrió la regla general: ${REGLAS[r].nombre}`) }
  const abrirNube = (id: string) => { setNube(id); alMirar(`Abrió la nube del número ${piezasDe(guia).find(p => p.id === id)?.valor}`) }
  const deDonde = pieza && <Hoja style={{ borderColor: C.amarillo, borderWidth: 4 }}><Letra clase="sub">¿De dónde sale el {pieza.valor}?</Letra><Lectura>{pieza.texto}</Lectura>{pieza.dibujo && <Dibujo {...pieza.dibujo} />}<Boton texto="Entendido" tono="pri" alTocar={() => setNube('')} /></Hoja>

  return <Hoja><Letra clase="sub">Paso a paso</Letra><Pizarra guia={guia} paso={null} alTocar={abrirNube} />{paso === null && (deDonde || <Letra clase="chico">Toca un número para ver cómo se obtuvo.</Letra>)}<Boton texto="Ver los pasos otra vez" alTocar={() => irA(0)} />
    <Modal visible={paso !== null} transparent={false} animationType="fade" statusBarTranslucent navigationBarTranslucent onRequestClose={() => { if (nube) setNube(''); else salir(false) }}>{paso !== null && <SafeAreaProvider><SafeAreaView style={{ flex: 1, backgroundColor: C.noche }}><ScrollView key={paso} contentContainerStyle={{ padding: 16, gap: 16 }}><Pizarra guia={guia} paso={paso} alTocar={abrirNube} />
      {deDonde || <Hoja><View style={{ gap: 6 }}><Letra clase="chico">Paso {paso + 1} de {total}{paso ? '' : ': identifico'}</Letra><View style={{ flexDirection: 'row', gap: 5 }}>{guia.pasos.map((_, i) => <View key={i} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: i <= paso ? C.accion : C.linea }} />)}</View></View>
        <ContenidoPaso cuentas={guia.pasos[paso]} primero={!paso} formula={guia.formula} regla={regla} alAbrirRegla={abrirRegla} />
        <Boton tono="pri" texto={paso + 1 < total ? 'Siguiente' : 'Ahora me toca a mí'} alTocar={() => paso + 1 < total ? irA(paso + 1) : salir(true)} /><Fila>{paso > 0 && <Boton texto="Anterior" alTocar={() => irA(paso - 1)} />}<Boton texto="Salir" alTocar={() => salir(false)} /></Fila></Hoja>}</ScrollView></SafeAreaView></SafeAreaProvider>}</Modal></Hoja>
}
const e = StyleSheet.create({ etiqueta: { minHeight: 44, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', borderRadius: 12, backgroundColor: C.ojoF, paddingHorizontal: 12, paddingVertical: 6 }, regla: { gap: 8, borderWidth: 2, borderColor: C.amarillo, borderRadius: 14, padding: 12 } })
