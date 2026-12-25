import { ActivityIndicator, View } from 'react-native'
import { Boton, Hoja, Letra } from '../components/Basicas'
import { C } from '../estilos/tema'
import Pantalla from './Pantalla'

export default function TemplateCarga({ error = '', alReintentar = () => {} }: { error?: string; alReintentar?: () => void }) {
  return <Pantalla>{error ? <Hoja><Letra clase="sub">No se pudo cargar</Letra><Letra>{error}</Letra><Boton texto="Intentar otra vez" tono="pri" alTocar={alReintentar} /></Hoja> : <View accessibilityLabel="Cargando" style={{ paddingTop: 120 }}><ActivityIndicator size="large" color={C.accion} /></View>}</Pantalla>
}
