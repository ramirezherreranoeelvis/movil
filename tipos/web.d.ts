/// <reference types="expo/types" />
/* Los archivos de la web leen su configuración de aquí. En el móvil no se usa: tiene su propio shared/entorno.ts. */
interface ImportMeta { readonly env: Record<string, string | undefined> }
declare module '*.png' { const foto: number; export default foto }
