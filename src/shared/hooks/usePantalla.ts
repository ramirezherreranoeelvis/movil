import { useFocusEffect } from 'expo-router'
import { useCallback, useRef } from 'react'
import { useCarga } from '@/shared/hooks/useCarga'

/* Como useCarga, y además vuelve a pedir los datos al regresar: en el celular la pantalla anterior sigue abierta debajo. */
export function usePantalla<T>(pedir: () => Promise<T>, claves: unknown[] = []) {
  const carga = useCarga(pedir, claves), { recargar } = carga, primera = useRef(true)
  useFocusEffect(useCallback(() => { if (primera.current) primera.current = false; else void recargar() }, [recargar]))
  return carga
}
