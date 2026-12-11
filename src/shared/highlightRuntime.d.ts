/**
 * @returns {HighlightRuntime | null}
 */
export function getHighlightRuntime(): HighlightRuntime | null;
/**
 * Preserve dependency injection for consumers that provide their own build.
 * @param {HighlightRuntime | null} value
 */
export function setHighlightRuntime(value: HighlightRuntime | null): void;
/**
 * Lazily load highlight.js from the declared package dependency once.
 * @returns {Promise<HighlightRuntime>}
 */
export function loadHighlightRuntime(): Promise<HighlightRuntime>;
/**
 * Highlight synchronously when the runtime has already loaded.
 * @param {string} code
 * @param {string} [language]
 * @returns {{ value: string, language: string } | null}
 */
export function highlightCode(code: string, language?: string): {
    value: string;
    language: string;
} | null;
export const HIGHLIGHT_RUNTIME_VERSION: "11.11.1";
export type HighlightRuntime = {
    highlightAuto(code: string): {
        value: string;
        language?: string;
    };
    highlight(code: string, options: {
        language: string;
        ignoreIllegals?: boolean;
    }): {
        value: string;
    };
    getLanguage(language: string): unknown;
};
