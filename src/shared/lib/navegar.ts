import { router } from 'expo-router'

/* En el móvil no están las páginas de administrar el colegio: esas se usan en la web. */
export const seAbre = (ruta: string) => !/^\/(accesos|colegio|mensajes|recursos?)(\/|$)/.test(ruta)
/* Las direcciones son las mismas de la web, así que los enlaces de los servicios sirven tal cual. */
const MENU = ['/', '/cursos', '/horario', '/avisos', '/perfil']
/* Avanza a una página. Si es del menú, regresa a ella en vez de abrirla encima. */
export const ir = (ruta: string) => MENU.includes(ruta) ? router.dismissTo(ruta as never) : router.push(ruta as never)
/* «← Matemática»: cierra lo que esté encima hasta llegar a esa página. */
export const regresar = (ruta: string) => router.dismissTo(ruta as never)
