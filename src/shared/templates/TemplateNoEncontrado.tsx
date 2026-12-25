import { Boton, Hoja, Letra } from '../components/Basicas'
import Pantalla from './Pantalla'

export default function TemplateNoEncontrado() {
  return <Pantalla><Hoja><Letra clase="sub">No encontramos esta página</Letra><Letra>Puede que ya no exista, que tu cuenta no tenga permiso para verla o que solo esté en la web.</Letra><Boton texto="Ir al inicio" tono="pri" a="/" /></Hoja></Pantalla>
}
