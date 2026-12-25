import { View } from 'react-native'
import { Boton, Hoja, Letra } from '@/shared/components/Basicas'
import { CaraAgente } from '@/shared/components/Dibujos'
import { etapasDe, TEMAS } from '@/shared/constantes'
import { C } from '@/shared/estilos/tema'
import type { Tema } from '@/shared/tipos'
import { enlaceAgente, type Entrega, type Tarea } from '@/tareas/service/tareasService'

export function CardTutorial({ tarea, tema, entrega: e, esAlumno }: { tarea: Tarea; tema: Tema; entrega: Entrega; esAlumno: boolean }) {
  const opcional = tarea.entrega === 'archivo', lectura = tema === 'lectura'
  return <Hoja><View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}><CaraAgente ancho={60} /><Letra clase="sub" style={{ flex: 1 }}>{lectura ? 'Lee con el agente' : opcional ? 'Practica antes con el agente' : 'Ejercicios con el agente'}</Letra></View>
    <Letra>{lectura ? 'Tus preguntas se responden con la misma lectura' : TEMAS[tema]}. {opcional ? 'No es obligatorio.' : 'Solo cuenta la última etapa. Las otras te preparan y puedes saltarlas.'}</Letra>
    <View style={{ gap: 4 }}>{etapasDe(tema).map((n, i) => <Letra key={n} color={e.etapas[i] === 'hecho' ? C.bien : C.tinta}>{e.etapas[i] === 'hecho' ? '✓' : `${i + 1}.`} {n}{e.etapas[i] === 'saltado' ? ' (saltado)' : ''}</Letra>)}</View>
    {e.marcadas > 0 && <Letra clase="fuerte">{esAlumno ? 'Resolviste' : 'Resolvió'} bien {e.bien} de {e.marcadas}.</Letra>}
    {esAlumno && <Boton tono="pri" a={enlaceAgente(tarea)} texto={e.etapas.some(Boolean) ? 'Seguir practicando' : 'Empezar'} />}</Hoja>
}
