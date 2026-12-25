import { useState, type ReactNode } from 'react'
import { Hoja, Boton, Letra } from './Basicas'
import { C } from '../estilos/tema'

/* alEnviar devuelve vacío si salió bien, o el mensaje que se muestra. */
export function Formulario({ titulo, boton, pie, enHoja = true, alEnviar, children }: { titulo?: string; boton: string; pie?: ReactNode; enHoja?: boolean; alEnviar: () => Promise<string>; children: ReactNode }) {
  const [ocupado, setOcupado] = useState(false), [error, setError] = useState('')
  const enviar = async () => { if (ocupado) return; setOcupado(true); setError(''); const mensaje = await alEnviar(); setError(mensaje); setOcupado(false) }
  const dentro = <>{titulo && <Letra clase="sub">{titulo}</Letra>}{children}{error !== '' && <Letra accessibilityRole="alert" color={C.mal}>{error}</Letra>}<Boton texto={ocupado ? 'Un momento…' : boton} tono="pri" ocupado={ocupado} alTocar={() => void enviar()} />{pie}</>
  return enHoja ? <Hoja>{dentro}</Hoja> : dentro
}
