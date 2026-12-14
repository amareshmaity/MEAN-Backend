## Import and export statement for different js/ts files

Import and export syntax across JavaScript and TypeScript files depends on whether the file uses CommonJS (CJS) or ECMAScript Modules (ESM). 



## 1. CommonJS Files (.cjs and default .js)

Node.js treats .cjs files—and .js files when "type": "module" is not set in `package.json`—as CommonJS. CommonJS loads modules synchronously using functions and objects.

* Named Exports. Attach properties to the exports object or export an object literal.

    ```javascript
    // Exporting
    const add = (a, b) => a + b;
    const subtract = (a, b) => a - b;
    module.exports = { add, subtract };

    // Importing
    const { add, subtract } = require('./math.cjs');

    ```
* Single / Default Export. Assign a single function, class, or value directly to module.exports.

    ```javascript
    // Exporting
    module.exports = function greet() { return 'Hello'; };

    // Importing
    const greet = require('./greet.cjs');
    ```

<br/>

## 2. ES Module Files (.mjs and "type": "module" .js)

Browsers and modern Node.js projects treat `.mjs` files—and .`js` files when `"type": "module"` is set in `package.json`—as ES Modules. ESM uses static, top-level keywords. 

* Named Exports & Imports. Use export before declarations and curly braces {} when importing. 

    ```javascript
    // Exporting
    export const PI = 3.14;
    export function multiply(a, b) { return a * b; }

    // Importing (explicit file extensions are required in Node.js ESM)
    import { PI, multiply } from './math.mjs';
    ```

* Default Exports & Imports. Each file can have one default export, imported without curly braces under any local name. 

    ```javascript
    // Exporting
    export default class Logger { /* ... */ }

    // Importing
    import MyLogger from './logger.mjs';
    ```

* Namespace & Dynamic Imports. Import everything into a single object or load modules asynchronously on demand. 

    ```javascript
    import * as math from './math.mjs';
    const module = await import('./math.mjs');
    ```

<br/>

## 3. TypeScript Files (.ts, .tsx, .mts, .cts)

TypeScript supports standard ESM syntax across all its file types and adds type-only imports/exports. When compiling with tsc, TypeScript transforms your syntax into either ESM or CommonJS based on tsconfig.json and the specific file extension. 

* Standard .ts and .tsx (React TypeScript). Uses standard ESM syntax, plus import type for interfaces and types so they are erased during compilation.

    ```typescript
    // Exporting
    export interface User { id: number; name: string; }
    export const getUser = (id: number): User => ({ id, name: 'Alex' });

    // Importing (TypeScript typically requires .js extension in relative paths for NodeNext)
    import { getUser, type User } from './user.js';
    ```

* Explicit ESM TypeScript (.mts / .mtsx). Always compiles to .mjs / .jsx using ESM syntax.

    ```typescript
    // Exporting in helper.mts
    export const status = 'ready';

    // Importing (reference the output .mjs extension)
    import { status } from './helper.mjs';
    ```

* Explicit CommonJS TypeScript (.cts / .ctsx). Always compiles to .cjs. Under strict settings like verbatimModuleSyntax, TypeScript uses special CommonJS-compatible syntax so types remain intact.

    ```typescript
    // Exporting in config.cts
    const config = { port: 3000 };
    export = config;

    // Importing
    import config = require('./config.cjs');
    Use code with caution.

    ```

<br/>

## Quick Reference Comparison
| File Extension | Module System | Export Syntax | Import Syntax |
|---------------|---------------|---------------|---------------|
| `.cjs` | CommonJS | `module.exports = ...` | `const x = require('./file.cjs')` |
| `.mjs` | ES Module | `export` / `export default` | `import { x } from './file.mjs'` |
| `.js` / `.jsx` | CJS or ESM *(depends on `package.json`)* | `module.exports` or `export` | `require()` or `import` |
| `.ts` / `.tsx` | Transpiled *(set by `tsconfig.json`)* | `export` / `export type` | `import { x, type T } from './file.js'` |
| `.mts` / `.mtsx` | ES Module *(compiles to `.mjs`)* | `export` / `export default` | `import { x } from './file.mjs'` |
| `.cts` / `.ctsx` | CommonJS *(compiles to `.cjs`)* | `export = ...` | `import x = require('./file.cjs')` |
