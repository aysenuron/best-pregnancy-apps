import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../app/lib/languages.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { resolveLanguage } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);

test("the browser's primary language matches all supported regional variants", () => {
  for (const [locale, language] of [
    ["en-GB", "en"],
    ["es-MX", "es"],
    ["fr-CA", "fr"],
    ["de-AT", "de"],
    ["it-CH", "it"],
    ["tr-TR", "tr"],
    ["ar-EG", "ar"],
  ]) {
    assert.equal(resolveLanguage(null, locale), language);
  }
});

test("unsupported or missing primary browser languages default to English", () => {
  assert.equal(resolveLanguage(null, "ja-JP"), "en");
  assert.equal(resolveLanguage(null, ""), "en");
});

test("a saved supported language takes priority over the browser language", () => {
  assert.equal(resolveLanguage("ar", "en-US"), "ar");
  assert.equal(resolveLanguage("en", "fr-CA"), "en");
  assert.equal(resolveLanguage("invalid", "es-MX"), "es");
});
