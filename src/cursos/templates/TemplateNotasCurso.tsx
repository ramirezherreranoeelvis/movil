import { Pressable, View } from 'react-native'
import { Hoja, Letra } from '@/shared/components/Basicas'
import { ir } from '@/shared/lib/navegar'
import { Caja, CabeceraCurso, LetraNota, Vacio } from '@/shared/components/Piezas'
import { ESCALA } from '@/shared/constantes'
import { CURSO } from '@/shared/datosPrueba'
import { enlaceCurso, enlaceNota } from '@/shared/lib/comunService'
import { diaDe, fechaCorta } from '@/shared/lib/fechas'
import Pantalla from '@/shared/templates/Pantalla'
import type { Curso, NotaPuesta } from '@/shared/tipos'

export default function TemplateNotasCurso({ curso = CURSO, notas = [], nombre = '', alRecargar }: { curso?: Curso; notas?: NotaPuesta[]; nombre?: string; alRecargar?: () => Promise<void> }) {
  return <Pantalla alRecargar={alRecargar}><CabeceraCurso curso={curso.nombre} titulo="Notas" sub={nombre} volver={enlaceCurso(curso)} />
    {notas.length ? notas.map(n => <Pressable key={n.materialId} accessibilityRole="link" onPress={() => ir(enlaceNota(n))}><Hoja><View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}><View style={{ flex: 1 }}><Letra clase="fuerte">{n.titulo}</Letra><Letra clase="chico">{ESCALA[n.nota]}, {fechaCorta(diaDe(n.fecha))}</Letra></View><LetraNota nota={n.nota} /></View>{n.comentario !== '' && <Letra>{n.comentario}</Letra>}</Hoja></Pressable>)
      : <Caja titulo="Sin notas"><Vacio>Todavía no hay notas en este curso.</Vacio></Caja>}</Pantalla>
}
