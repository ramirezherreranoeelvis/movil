import { Tabs } from 'expo-router'
import { Icono, type NombreIcono } from '@/shared/components/Icono'
import { C } from '@/shared/estilos/tema'

const MENU: [ruta: string, texto: string, icono: NombreIcono][] = [['index', 'Inicio', 'panel'], ['cursos', 'Cursos', 'cursos'], ['horario', 'Horario', 'horario'], ['avisos', 'Avisos', 'campana'], ['perfil', 'Perfil', 'perfil']]
/* El menú de abajo. */
export default function TemplateMarco({ sinLeer = 3 }: { sinLeer?: number }) {
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: C.accion, tabBarInactiveTintColor: C.suave, tabBarLabelStyle: { fontSize: 12.5, fontWeight: '600' }, tabBarStyle: { backgroundColor: '#fff', borderTopColor: C.linea }, sceneStyle: { backgroundColor: C.fondo } }}>
    {MENU.map(([name, title, icono]) => <Tabs.Screen key={name} name={name} options={{ title, tabBarIcon: ({ color }) => <Icono nombre={icono} color={String(color)} />, tabBarBadge: name === 'avisos' && sinLeer ? sinLeer > 99 ? '99+' : sinLeer : undefined, tabBarBadgeStyle: { backgroundColor: C.amarillo, color: C.tinta } }} />)}</Tabs>
}
