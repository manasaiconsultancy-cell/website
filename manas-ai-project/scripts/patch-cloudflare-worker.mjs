/**
 * Post-build patches for @opennextjs/cloudflare + Next.js 16.
 *
 * Patch 1 — findSourceMap polyfill
 *   workerd's node:module doesn't implement findSourceMap, which Next.js 16
 *   calls during error handling. Injects a no-op into cloudflare/init.js.
 *
 * Patch 2 — getMiddlewareManifest stub
 *   @opennextjs/cloudflare patches loadNodeMiddleware to a no-op, but
 *   getMiddlewareManifest (called first) still tries to dynamically require
 *   middleware-manifest.json, which crashes in workerd.
 *   We stub it to always return null so execution falls through to
 *   loadNodeMiddleware (the patched no-op) safely.
 *
 * Run automatically via: pnpm run deploy  (see package.json)
 */

import { readFileSync, writeFileSync } from "node:fs";

// ── Patch 1: findSourceMap polyfill in cloudflare/init.js ────────────────────

const INIT_PATH = ".open-next/cloudflare/init.js";
const FIND_SOURCE_MAP_MARKER = "findSourceMap polyfill";

const FIND_SOURCE_MAP_POLYFILL = `
// ${FIND_SOURCE_MAP_MARKER}: workerd's node:module doesn't implement findSourceMap (Next.js 16 requires it).
try {
  if (typeof require !== "undefined") {
    const _nodeModule = require("module");
    if (_nodeModule) {
      Object.defineProperty(_nodeModule, "findSourceMap", {
        value: () => null,
        writable: true,
        configurable: true,
      });
    }
  }
} catch {}
`;

const initContent = readFileSync(INIT_PATH, "utf-8");
if (initContent.includes(FIND_SOURCE_MAP_MARKER)) {
  console.log("✓ patch 1: findSourceMap polyfill already present");
} else {
  writeFileSync(INIT_PATH, FIND_SOURCE_MAP_POLYFILL + initContent);
  console.log("✓ patch 1: injected findSourceMap polyfill into", INIT_PATH);
}

// ── Patch 2: stub getMiddlewareManifest in server-functions handler ──────────

const HANDLER_PATH =
  ".open-next/server-functions/default/handler.mjs";

// The minified pattern from next-server.js bundled into handler.mjs.
// It tries to dynamically require middleware-manifest.json which isn't
// supported in workerd — stub it to always return null.
const MIDDLEWARE_MANIFEST_OLD =
  "getMiddlewareManifest(){return this.minimalMode?null:require(this.middlewareManifestPath)}";
const MIDDLEWARE_MANIFEST_NEW =
  "getMiddlewareManifest(){return null/* patched: dynamic require not supported in workerd */}";

const handlerContent = readFileSync(HANDLER_PATH, "utf-8");

if (handlerContent.includes("patched: dynamic require not supported in workerd")) {
  console.log("✓ patch 2: getMiddlewareManifest already stubbed");
} else if (handlerContent.includes(MIDDLEWARE_MANIFEST_OLD)) {
  writeFileSync(
    HANDLER_PATH,
    handlerContent.replace(MIDDLEWARE_MANIFEST_OLD, MIDDLEWARE_MANIFEST_NEW)
  );
  console.log("✓ patch 2: stubbed getMiddlewareManifest in", HANDLER_PATH);
} else {
  console.warn(
    "⚠ patch 2: could not find getMiddlewareManifest pattern — skipping (may already be fixed upstream)"
  );
}
