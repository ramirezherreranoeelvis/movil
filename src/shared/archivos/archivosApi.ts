import { File as Local } from 'expo-file-system'
import { revisar, supabase } from '@/shared/api/supabase'

const cubo = () => supabase.storage.from('archivos')
export interface Lugar { material_id?: string; entrega_id?: string }
/* Lo que devuelven la cámara y el selector de archivos. Tiene lo mismo que usa la web de un archivo, y además dónde está en el teléfono. */
export interface ArchivoLocal { name: string; size: number; uri: string }

/* Igual que en la web, salvo que el contenido se lee del teléfono antes de subirlo. */
export const archivosApi = {
  subir: async (ruta: string, archivo: File, tipo: string) => revisar(await cubo().upload(ruta, await new Local((archivo as unknown as ArchivoLocal).uri).arrayBuffer(), { contentType: tipo })),
  registrar: async (fila: Lugar & { ruta: string; nombre: string; tamano: number; texto?: string }) => revisar(await supabase.from('archivos').insert(fila)),
  quitarRegistro: async (id: string) => revisar(await supabase.from('archivos').delete().eq('id', id)),
  borrar: async (rutas: string[]) => revisar(await cubo().remove(rutas)),
  enlace: async (ruta: string) => revisar<{ signedUrl: string }>(await cubo().createSignedUrl(ruta, 3600)).signedUrl,
  enlaceDescarga: async (ruta: string, nombre: string) => revisar<{ signedUrl: string }>(await cubo().createSignedUrl(ruta, 3600, { download: nombre })).signedUrl,
}
