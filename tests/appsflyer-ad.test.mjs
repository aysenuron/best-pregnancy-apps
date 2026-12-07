import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = await readFile(new URL("../app/lib/appsflyer-ad.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
});
const { getAppsFlyerAdParameters } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

// Exercise the real parameter resolution function in the repository's Smart Script.
// Parse the vendored script without executing its browser/storage/network setup.
const sdkSource = await readFile(new URL("../public/af_script.js", import.meta.url), "utf8");
const sdk = ts.createSourceFile("af_script.js", sdkSource, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
const sdkDeclarations = {};
function findResolver(node) {
  if (ts.isVariableDeclaration(node) && ["getParameterValue"].includes(node.name.getText(sdk))) {
    sdkDeclarations[node.name.getText(sdk)] = node.initializer.getText(sdk);
  }
  ts.forEachChild(node, findResolver);
}
findResolver(sdk);
assert.ok(sdkDeclarations.getParameterValue, "Smart Script must expose its parameter resolver");
const sdkContext = vm.createContext({});
vm.runInContext(Object.entries(sdkDeclarations).map(([name, initializer]) => `var ${name} = ${initializer};`).join("\n"), sdkContext);
const resolveAd = sdkContext.getParameterValue;

function withRenderedVariant(marker, run) {
  const previous = globalThis.document;
  globalThis.document = {
    // A stale B cookie must not override the actual rendered design.
    cookie: "pregnancy_landing_v1=redesign",
    querySelector: () => marker === null ? null : { getAttribute: () => marker },
  };
  try { run(); }
  finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
}

test("AppsFlyer defaults remain neutral regardless of retired design markers or stale cookies", () => {
  for (const marker of ["original", "redesign", null]) {
    withRenderedVariant(marker, () => {
      assert.equal(resolveAd({}, getAppsFlyerAdParameters()), "bestpregnancyapp_web_ad");
    });
  }
});

test("Smart Script keeps explicit utm_ad and cub_ad attribution ahead of the website default", () => {
  for (const marker of ["original", "redesign"]) {
    withRenderedVariant(marker, () => {
      const ad = getAppsFlyerAdParameters();
      assert.equal(resolveAd({ utm_ad: "campaign-ad", cub_ad: "cub-ad" }, ad), "campaign-ad");
      assert.equal(resolveAd({ cub_ad: "cub-ad" }, ad), "cub-ad");
      assert.equal(resolveAd({ utm_ad: "", cub_ad: "cub-ad" }, ad), "cub-ad");
    });
  }
});

test("AppsFlyer ad configuration can be imported and resolved without browser globals", () => {
  assert.equal(typeof document, "undefined");
  assert.equal(resolveAd({}, getAppsFlyerAdParameters()), "bestpregnancyapp_web_ad");
});
