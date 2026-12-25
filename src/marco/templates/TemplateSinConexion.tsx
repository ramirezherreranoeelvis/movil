import { Hoja, Letra } from '@/shared/components/Basicas'
import Pantalla from '@/shared/templates/Pantalla'

/* Se ve solo mientras se instala el proyecto, si falta el archivo .env.local. */
export default function TemplateSinConexion() {
  return <Pantalla><Hoja><Letra clase="titulo">Falta conectar la base de datos</Letra><Letra>1. Copia el archivo .env.example con el nombre .env.local.</Letra><Letra>2. Escribe los mismos tres datos que usa la web.</Letra><Letra>3. Vuelve a iniciar la app con bun run start --clear.</Letra></Hoja></Pantalla>
}
