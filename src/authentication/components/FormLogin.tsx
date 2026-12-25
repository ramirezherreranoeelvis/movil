import { useState } from 'react'
import type { CuerpoLogin } from '@/authentication/service/authenticationService'
import { Enlace } from '@/shared/components/Basicas'
import { Campo, CampoClave } from '@/shared/components/Campo'
import { Formulario } from '@/shared/components/Formulario'

export function FormLogin({ alEnviar }: { alEnviar: (c: CuerpoLogin) => Promise<string> }) {
  const [usuario, setUsuario] = useState(''), [clave, setClave] = useState('')
  return <Formulario titulo="Iniciar sesión" boton="Entrar" alEnviar={() => alEnviar({ usuario: usuario.trim(), clave })} pie={<Enlace a="/solicitar-acceso" texto="No tengo cuenta, solicitar acceso" />}>
    <Campo titulo="Usuario" value={usuario} onChangeText={setUsuario} maxLength={30} autoCapitalize="none" autoCorrect={false} autoComplete="username" />
    <CampoClave titulo="Contraseña" valor={clave} alCambiar={setClave} />
  </Formulario>
}
