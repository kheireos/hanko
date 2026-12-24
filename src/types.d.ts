declare module '*.ink' {
  const json: unknown;
  export default json;
}

/** Made by the Vite plugin from lang/ (scripts/lang-lib.mjs). English is first and has nothing to load. */
declare module 'virtual:languages' {
  export const LANGUAGES: { code: string; name: string }[];
  export const load: Record<string, () => Promise<{ default: Record<string, string> }>>;
}
