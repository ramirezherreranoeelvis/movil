import { colorCurso } from '@/shared/lib/colores'

/* Los mismos colores de la web: los del escudo. El rojo de marca nunca señala un error. */
export const C = {
  tinta: '#14213f', suave: '#4f5d7a', linea: '#cdd8ec', fondo: '#e8effa', hoja: '#ffffff', accion: '#1e4296', accionOsc: '#15306f', claro: '#e4ecfb', rojo: '#dc1f2b', amarillo: '#ffdc2e',
  bien: '#1f7a4d', bienF: '#e0f3e8', ojo: '#8a5200', ojoF: '#fff5c2', mal: '#8f2f12', malF: '#fde9df', noche: '#071130',
}
export const TONOS: Record<string, { fondo: string; letra: string }> = { bien: { fondo: C.bienF, letra: C.bien }, ojo: { fondo: C.ojoF, letra: C.ojo }, mal: { fondo: C.malF, letra: C.mal }, '': { fondo: C.claro, letra: C.accion } }
/* La web guarda el color de cada curso como variable de CSS. Aquí se lee el color directo. */
export const colorDe = (curso: string) => (colorCurso(curso) as unknown as { '--c': string })['--c']
