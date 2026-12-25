import { createContext, useContext } from 'react'

/* Después de entrar, la app vuelve a leer la sesión y muestra las páginas de esa persona. */
export const EntrarContext = createContext<() => Promise<void>>(async () => {})
export const useEntrar = () => useContext(EntrarContext)
