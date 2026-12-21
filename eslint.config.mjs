// Undefined-name guard config (2026-12-14). No imports, no extra packages —
// scripts/check-undef.mjs fetches ESLint on demand and points it here.
// Only rules that are runtime crashes; no style rules.
const GLOBALS = Object.fromEntries([
  "window","document","navigator","localStorage","sessionStorage","fetch","console",
  "setTimeout","clearTimeout","setInterval","clearInterval","requestAnimationFrame","cancelAnimationFrame",
  "URL","URLSearchParams","Blob","File","FileReader","crypto","TextEncoder","TextDecoder",
  "AbortController","AbortSignal","Headers","Request","Response","ReadableStream","FormData","WebSocket","Worker",
  "CustomEvent","Event","KeyboardEvent","Notification","Audio","Image","matchMedia","indexedDB",
  "structuredClone","atob","btoa","queueMicrotask","alert","confirm","prompt","location","history",
  "HTMLElement","Element","Node","MutationObserver","IntersectionObserver","ResizeObserver",
  "AudioContext","webkitAudioContext","SpeechRecognition","webkitSpeechRecognition","speechSynthesis",
  "SpeechSynthesisUtterance","DOMParser","XMLSerializer","caches","self","screen","getComputedStyle",
  "scrollTo","open","dispatchEvent","addEventListener","removeEventListener","CSS","visualViewport",
  "devicePixelRatio","innerWidth","innerHeight","performance","Intl","globalThis",
  "process","Buffer","setImmediate","clearImmediate","require","module","__dirname","__filename","exports",
  "__APP_VERSION__",
].map((g) => [g, "readonly"]));

export default [
  {
    files: ["src/**/*.{js,jsx}", "netlify/functions/**/*.js", "scripts/**/*.mjs"],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: GLOBALS,
    },
    // The code carries "eslint-disable-next-line react-hooks/exhaustive-deps"
    // comments from an earlier setup; register that rule name as a no-op so
    // the comments are not themselves reported as errors.
    plugins: { "react-hooks": { rules: { "exhaustive-deps": { create: () => ({}) } } } },
    linterOptions: { reportUnusedDisableDirectives: "off" },
    rules: {
      "no-undef": "error",
      "no-dupe-keys": "error",
      "no-import-assign": "error",
      // 2026-12-21: a stray ",," left a hole in the lessons list; looking up any
      // lesson after the hole crashed the Library (three lessons unreachable).
      "no-sparse-arrays": "error",
    },
  },
];
