import { View } from 'react-native'
import type { Aviso } from '@/avisos/service/avisosService'
import { Boton, Fila, Hoja, Letra } from '@/shared/components/Basicas'
import { ir, seAbre } from '@/shared/lib/navegar'
import { Etiqueta, LetraNota } from '@/shared/components/Piezas'
import { C } from '@/shared/estilos/tema'
import { fechaCorta } from '@/shared/lib/fechas'

export function CardAviso({ aviso: a, alLeer }: { aviso: Aviso; alLeer: (a: Aviso) => void }) {
  return <Hoja style={!a.leido && { borderColor: C.accion, borderWidth: 2 }}>{!a.leido && <Etiqueta tono="ojo">Nuevo</Etiqueta>}<Letra clase="sub">{a.titulo}</Letra><Letra clase="chico">{a.de}, {fechaCorta(a.fecha)}</Letra>{a.texto !== '' && <Letra selectable>{a.texto}</Letra>}
    {a.reportes.map(r => <View key={r.id} style={{ gap: 8 }}><Letra clase="fuerte">Reporte de {r.alumno} al {fechaCorta(r.fecha)}</Letra>{r.cursos.map(c => <View key={c.curso} style={{ borderTopWidth: 1, borderTopColor: C.linea, paddingTop: 8, gap: 4 }}><Letra clase="fuerte">{c.curso}</Letra><Letra>Entregó {c.entregadas} de {c.total}. Atrasadas: {c.atrasadas}.</Letra><Fila>{c.notas.length ? c.notas.map((n, i) => <LetraNota key={i} nota={n} />) : <Letra clase="chico">Sin notas</Letra>}</Fila></View>)}</View>)}
    <Fila>{a.enlace !== '' && seAbre(a.enlace) && <Boton texto="Abrir" tono="pri" alTocar={() => { if (!a.leido) alLeer(a); ir(a.enlace) }} />}{!a.leido && <Boton texto="Marcar como leído" alTocar={() => alLeer(a)} />}</Fila></Hoja>
}
