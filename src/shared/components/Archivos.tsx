import * as Documentos from 'expo-document-picker'
import * as Imagenes from 'expo-image-picker'
import { Pressable, StyleSheet, View } from 'react-native'
import type { ArchivoLocal } from '@/shared/archivos/archivosApi'
import { useAvisar } from '@/shared/hooks/useAvisar'
import { intentar } from '@/shared/lib/intentar'
import { extension, peso } from '@/shared/lib/texto'
import type { Archivo } from '@/shared/tipos'
import { C } from '../estilos/tema'
import { Boton, Fila, Letra } from './Basicas'
import { Icono } from './Icono'

export function ListaArchivos({ archivos, alAbrir, alQuitar }: { archivos: Archivo[]; alAbrir: (a: Archivo) => void; alQuitar?: (a: Archivo) => void }) {
  return archivos.length ? <View style={{ gap: 8 }}>{archivos.map(a => <Renglon key={a.id} nombre={a.nombre} tamano={a.tamano} alAbrir={() => alAbrir(a)} alQuitar={alQuitar && (() => alQuitar(a))} />)}</View> : null
}
function Renglon({ nombre, tamano, alAbrir, alQuitar }: { nombre: string; tamano: number; alAbrir?: () => void; alQuitar?: () => void }) {
  return <View style={e.renglon}><Pressable accessibilityRole={alAbrir ? 'button' : undefined} accessibilityLabel={alAbrir ? `Abrir ${nombre}` : nombre} disabled={!alAbrir} onPress={alAbrir} style={e.archivo}><Icono nombre="archivo" color={C.accion} /><View style={{ flex: 1 }}><Letra numberOfLines={2}>{nombre}</Letra><Letra clase="chico">{peso(tamano)}</Letra></View></Pressable>
    {alQuitar && <Pressable accessibilityRole="button" accessibilityLabel={`Quitar ${nombre}`} hitSlop={8} onPress={alQuitar}><Letra clase="fuerte" color={C.mal}>Quitar</Letra></Pressable>}</View>
}

/* Un iPhone guarda fotos .heic, pero las entrega convertidas: manda la terminación del archivo que llegó. */
const deImagen = (r: Imagenes.ImagePickerResult): ArchivoLocal[] => r.canceled ? [] : r.assets.map((a, i) => ({ uri: a.uri, size: a.fileSize || 1, name: `${(a.fileName ?? `foto-${i + 1}`).replace(/\.\w+$/, '')}.${extension(a.uri) || 'jpg'}` }))
/* La cámara, las fotos del teléfono o un documento. Se suben recién al entregar. */
export function CampoArchivos({ elegidos, alCambiar }: { elegidos: ArchivoLocal[]; alCambiar: (a: ArchivoLocal[]) => void }) {
  const avisar = useAvisar()
  const agregar = async (pedir: () => Promise<ArchivoLocal[]>) => { let nuevos: ArchivoLocal[] = []; const error = await intentar(async () => { nuevos = await pedir() }); if (error) avisar(error, true); if (nuevos.length) alCambiar([...elegidos, ...nuevos]) }
  const camara = async () => { if (!(await Imagenes.requestCameraPermissionsAsync()).granted) throw new Error('Para tomar la foto, permite que la app use la cámara.'); return deImagen(await Imagenes.launchCameraAsync({ quality: .7 })) }
  const fotos = async () => deImagen(await Imagenes.launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: true, quality: .7 }))
  const documento = async () => { const r = await Documentos.getDocumentAsync({ multiple: true, copyToCacheDirectory: true }); return r.canceled ? [] : r.assets.map(a => ({ uri: a.uri, name: a.name, size: a.size ?? 1 })) }
  return <View style={{ gap: 8 }}><Fila><Boton texto="Tomar foto" alTocar={() => void agregar(camara)} /><Boton texto="Elegir fotos" alTocar={() => void agregar(fotos)} /><Boton texto="Elegir archivo" alTocar={() => void agregar(documento)} /></Fila>
    {elegidos.map(a => <Renglon key={a.uri} nombre={a.name} tamano={a.size} alQuitar={() => alCambiar(elegidos.filter(x => x !== a))} />)}</View>
}
const e = StyleSheet.create({ renglon: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: C.linea, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 }, archivo: { flex: 1, minHeight: 40, flexDirection: 'row', alignItems: 'center', gap: 10 } })
