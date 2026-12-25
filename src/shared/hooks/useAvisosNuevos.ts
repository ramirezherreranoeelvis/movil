import { createContext, useContext } from 'react'

/* El menú cuenta los avisos sin leer. La página de avisos le pide contar otra vez cuando se lee uno. */
export interface ContextoMarco { contarAvisos: () => Promise<void> }
export const MarcoContext = createContext<ContextoMarco>({ contarAvisos: async () => {} })
export const useAvisosNuevos = () => useContext(MarcoContext).contarAvisos
