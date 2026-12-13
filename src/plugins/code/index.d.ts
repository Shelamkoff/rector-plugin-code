import type {} from './locale/keys.js'
/**
 * Create an immutable Code block definition with optional syntax-highlighting runtime and stylesheet configuration.
 * @param {{hljs?: import('../../shared/highlightRuntime.js').HighlightRuntime, injectStyles?: boolean, css?: string}} [config]
 * @returns {import('@shelamkoff/rector-model/plugin-kit/types').BlockPluginDefinition<{code:string,language:string,fontSize?:number}>}
 */
export function createCodePlugin(config?: {
    hljs?: import("../../shared/highlightRuntime.js").HighlightRuntime;
    injectStyles?: boolean;
    css?: string;
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<{
    code: string;
    language: string;
    fontSize?: number;
}>;
