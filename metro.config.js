const fs = require('fs')
const path = require('path')
const { getDefaultConfig } = require('expo/metro-config')

/* La app usa los managers, servicios, api y reglas del agente de la carpeta web, sin copiarlos.
   «@/algo» se busca primero en movil/src y, si no está, en web/src. Por eso, si aquí hay un archivo con la misma ruta, gana el de aquí. */
const MOVIL = path.join(__dirname, 'src'), WEB = path.resolve(__dirname, '../web/src')
const FORMAS = ['.tsx', '.ts', '/index.ts', '/index.tsx']

const esArchivo = ruta => fs.statSync(ruta, { throwIfNoEntry: false })?.isFile() ?? false
const buscar = relativa => {
  for (const base of [MOVIL, WEB]) for (const forma of FORMAS) { const ruta = path.join(base, relativa + forma); if (esArchivo(ruta)) return ruta }
  return null
}

const config = getDefaultConfig(__dirname)
config.watchFolders = [...(config.watchFolders ?? []), WEB]
config.resolver.resolveRequest = (contexto, nombre, plataforma) => {
  const deLaWeb = contexto.originModulePath.startsWith(WEB + path.sep)
  const propio = nombre.startsWith('@/') ? nombre.slice(2) : deLaWeb && nombre.startsWith('.') ? path.relative(WEB, path.resolve(path.dirname(contexto.originModulePath), nombre)) : null
  if (propio !== null) {
    const filePath = buscar(propio)
    if (filePath) return { type: 'sourceFile', filePath }
    throw new Error(`No existe «${nombre}» en movil/src ni en web/src. Lo pide ${contexto.originModulePath}`)
  }
  /* Las librerías siempre salen de movil/node_modules: así hay una sola copia de React y de Supabase. */
  return contexto.resolveRequest(deLaWeb ? { ...contexto, originModulePath: path.join(__dirname, 'package.json') } : contexto, nombre, plataforma)
}
module.exports = config
