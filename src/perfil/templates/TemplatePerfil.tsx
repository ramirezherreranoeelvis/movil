import type { CuerpoClave } from '@/perfil/service/perfilService'
import { Boton, Letra } from '@/shared/components/Basicas'
import { Cabecera, Caja } from '@/shared/components/Piezas'
import { ROLES } from '@/shared/constantes'
import Pantalla from '@/shared/templates/Pantalla'
import type { Perfil, Persona } from '@/shared/tipos'
import { FormClave } from '../components/FormClave'

const PERFIL: Perfil = { id: 'p1', nombre: 'Rosa Silva Núñez', usuario: 'padre', rol: 'padre', estado: 'activo' }
interface Props { perfil?: Perfil; hijos?: Persona[]; alCambiarClave?: (c: CuerpoClave) => Promise<string>; alSalir?: () => void }
export default function TemplatePerfil({ perfil = PERFIL, hijos = [], alCambiarClave = async () => '', alSalir = () => {} }: Props) {
  return <Pantalla><Cabecera titulo={perfil.nombre} sub={ROLES[perfil.rol]} /><Caja titulo="Tu cuenta"><Letra>Usuario: <Letra clase="fuerte">{perfil.usuario}</Letra></Letra>{hijos.length > 0 && <Letra>Hijos: <Letra clase="fuerte">{hijos.map(h => h.nombre).join(', ')}</Letra></Letra>}<Boton texto="Cerrar sesión" alTocar={alSalir} /></Caja><FormClave alEnviar={alCambiarClave} /></Pantalla>
}
