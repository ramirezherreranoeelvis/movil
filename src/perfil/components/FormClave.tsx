import { useState } from 'react'
import type { CuerpoClave } from '@/perfil/service/perfilService'
import { CampoClave } from '@/shared/components/Campo'
import { Formulario } from '@/shared/components/Formulario'

export function FormClave({ alEnviar }: { alEnviar: (c: CuerpoClave) => Promise<string> }) {
  const [actual, setActual] = useState(''), [nueva, setNueva] = useState(''), [repite, setRepite] = useState('')
  const enviar = async () => { const mensaje = await alEnviar({ actual, nueva, repite }); if (!mensaje) { setActual(''); setNueva(''); setRepite('') } return mensaje }
  return <Formulario titulo="Cambiar contraseña" boton="Cambiar contraseña" alEnviar={enviar}><CampoClave titulo="Contraseña actual" valor={actual} alCambiar={setActual} /><CampoClave titulo="Contraseña nueva" valor={nueva} alCambiar={setNueva} nueva /><CampoClave titulo="Repite la contraseña nueva" valor={repite} alCambiar={setRepite} nueva /></Formulario>
}
