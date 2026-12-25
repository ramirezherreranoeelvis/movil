import { router } from 'expo-router'
import { useState } from 'react'
import type { CuerpoSolicitud } from '@/authentication/service/authenticationService'
import { Enlace } from '@/shared/components/Basicas'
import { Campo, CampoClave } from '@/shared/components/Campo'
import { Formulario } from '@/shared/components/Formulario'
import { Selector } from '@/shared/components/Selector'

const ROLES = [{ valor: 'padre', texto: 'Padre o madre' }, { valor: 'alumno', texto: 'Alumno' }, { valor: 'docente', texto: 'Docente' }]
export function FormSolicitud({ alEnviar }: { alEnviar: (c: CuerpoSolicitud) => Promise<string> }) {
  const [nombre, setNombre] = useState(''), [rol, setRol] = useState('padre'), [usuario, setUsuario] = useState(''), [clave, setClave] = useState('')
  return <Formulario titulo="Solicitar acceso" boton="Enviar solicitud" alEnviar={() => alEnviar({ nombre: nombre.trim(), rol, usuario: usuario.trim(), clave })} pie={<Enlace alTocar={() => router.back()} texto="Ya tengo una cuenta" />}>
    <Campo titulo="Nombre completo" value={nombre} onChangeText={setNombre} maxLength={60} autoComplete="name" /><Selector nombre="Soy" opciones={ROLES} elegido={rol} alElegir={setRol} />
    <Campo titulo="Usuario" value={usuario} onChangeText={setUsuario} maxLength={30} autoCapitalize="none" autoCorrect={false} autoComplete="username-new" />
    <CampoClave titulo="Contraseña" valor={clave} alCambiar={setClave} nueva />
  </Formulario>
}
