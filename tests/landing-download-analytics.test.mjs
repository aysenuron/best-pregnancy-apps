import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import ts from "typescript";

const moduleUrl = (source) => {
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  });
  return `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`;
};
const reactUrl = moduleUrl("export function useEffect(effect) { globalThis.__analyticsEffect = effect; }");
const source = (await readFile(new URL("../app/components/LandingDownloadAnalytics.tsx", import.meta.url), "utf8"))
  .replace('"react"', JSON.stringify(reactUrl));
const { LandingDownloadAnalytics } = await import(moduleUrl(source));

function browser({ path = "/", cookie = "original", marker = "original", gtag = true } = {}, run) {
  const previous = { window: globalThis.window, document: globalThis.document, Element: globalThis.Element, IntersectionObserver: globalThis.IntersectionObserver, MutationObserver: globalThis.MutationObserver };
  const events = [];
  const listeners = new Set();
  const links = [];
  const visibilityObservers = [];
  const mutationObservers = [];
  globalThis.IntersectionObserver = class {
    constructor(callback) { this.callback = callback; this.targets = new Set(); visibilityObservers.push(this); }
    observe(link) { this.targets.add(link); }
    unobserve(link) { this.targets.delete(link); }
    disconnect() { this.targets.clear(); this.disconnected = true; }
  };
  globalThis.MutationObserver = class {
    constructor(callback) { this.callback = callback; mutationObservers.push(this); }
    observe() {}
    disconnect() { this.disconnected = true; }
  };
  class FakeElement {
    constructor(link) { this.link = link; }
    closest() { return this.link; }
  }
  globalThis.Element = FakeElement;
  globalThis.window = {
    location: { pathname: path, origin: "https://bestpregnancy.app" },
    ...(gtag ? { gtag: (...args) => events.push(args) } : {}),
  };
  globalThis.document = {
    cookie: cookie === null ? "" : `unrelated=1; pregnancy_landing_v1=${cookie}`,
    querySelector: () => ({ getAttribute: () => marker }),
    querySelectorAll: () => links,
    body: {},
    addEventListener: (_, listener) => listeners.add(listener),
    removeEventListener: (_, listener) => listeners.delete(listener),
  };
  const mount = () => {
    LandingDownloadAnalytics();
    return globalThis.__analyticsEffect();
  };
  const click = (href, id = "", options = {}) => {
    const target = new FakeElement({ href, id });
    for (const listener of listeners) listener({ target, button: 0, defaultPrevented: false, ...options });
  };
  const addLink = (id, href = "https://app.cubtale.com/VTch?gclid=private") => {
    const link = { id, href };
    links.push(link);
    for (const observer of mutationObservers) if (!observer.disconnected) observer.callback([]);
    return link;
  };
  const show = (link, ratio = 1) => {
    for (const observer of visibilityObservers) {
      if (observer.targets.has(link)) observer.callback([{ target: link, isIntersecting: ratio > 0, intersectionRatio: ratio }]);
    }
  };
  try { run({ events, mount, click, listeners, addLink, show, visibilityObservers, mutationObservers }); }
  finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
    delete globalThis.__analyticsEffect;
  }
}

test("CTA analytics sends no extra page exposure and does not depend on retired assignments", () => {
  for (const cookie of [null, "original", "redesign", "invalid"]) {
    browser({ cookie, marker: null }, ({ events, mount, click, listeners }) => {
      const cleanup = mount();
      assert.equal(events.length, 0);
      click("https://app.cubtale.com/VTch", "cubtale-btn");
      assert.deepEqual(events, [["event", "landing_cta_click", { link_id: "cubtale-btn" }]]);
      cleanup();
      assert.equal(listeners.size, 0);
    });
  }
});

test("delegated CTA events cover downloads and pump links without sending destinations or arbitrary IDs", () => {
  browser({}, ({ events, mount, click }) => {
    mount();
    click("https://app.cubtale.com/VTch/pregnancy?utm_source=private", "cubtale-btn");
    click("https://a.cubtale.link/free_pump_bestpregnancy?email=private", "free-pump-btn");
    click("https://app.cubtale.com/VTch?gclid=private", "arbitrary-personal-data");
    click("https://apps.apple.com/app/id123", "app-install");
    click("https://www.babycenter.com/", "babycenter-btn");
    click("javascript:alert(1)", "cubtale-btn");
    click("https://app.cubtale.com/VTch", "cubtale-btn", { defaultPrevented: true });
    assert.deepEqual(events.map((entry) => entry[2]), [
      { link_id: "cubtale-btn" },
      { link_id: "free-pump-btn" },
      { link_id: "cubtale-download" },
      { link_id: "app-store-install" },
    ]);
    assert.ok(events.every((entry) => entry[1] === "landing_cta_click"));
    assert.equal(JSON.stringify(events).includes("private"), false);
  });
});

test("events queue in the existing Google dataLayer when gtag has not initialized", () => {
  browser({ gtag: false }, ({ mount, click }) => {
    mount();
    click("https://app.cubtale.com/VTch", "cubtale-btn");
    const queued = globalThis.window.dataLayer.map((entry) => Array.from(entry));
    assert.equal(queued.length, 1);
    assert.equal(queued[0][1], "landing_cta_click");
    assert.deepEqual(queued[0][2], { link_id: "cubtale-btn" });
  });
});


test("button impressions require half visibility and count once across scrolling and effect remounts", () => {
  browser({ cookie: "redesign", marker: "redesign" }, ({ events, mount, addLink, show }) => {
    const button = addLink("cubtale-btn");
    const cleanup = mount();
    show(button, 0);
    show(button, 0.49);
    assert.equal(events.length, 0);
    show(button, 0.5);
    show(button, 1);
    cleanup();
    mount();
    show(button, 1);
    assert.deepEqual(events, [["event", "landing_cta_impression", {
      link_id: "cubtale-btn",
    }]]);
    assert.equal(JSON.stringify(events).includes("private"), false);
  });
});

test("late sticky offers and store badges have distinct impression and click IDs", () => {
  browser({}, ({ events, mount, addLink, show, click, visibilityObservers, mutationObservers }) => {
    const cleanup = mount();
    for (const id of ["sticky-cubtale-download-btn", "cubtale-app-store-btn", "cubtale-google-play-btn", "free-pump-btn"]) {
      const href = id === "free-pump-btn" ? "https://a.cubtale.link/free_pump_bestpregnancy" : "https://app.cubtale.com/VTch";
      const link = addLink(id, href);
      show(link);
      click(href, id);
      assert.equal(events.at(-2)[1], "landing_cta_impression");
      assert.equal(events.at(-2)[2].link_id, id);
      assert.equal(events.at(-1)[2].link_id, id);
    }
    const untracked = addLink("other", "https://www.babycenter.com/");
    const count = events.length;
    show(untracked);
    assert.equal(events.length, count);
    cleanup();
    assert.ok(visibilityObservers.every(o => o.disconnected));
    assert.ok(mutationObservers.every(o => o.disconnected));
  });
});

test("click tracking works without visibility APIs and ignores canceled and non-primary clicks", () => {
  browser({}, ({ events, mount, click }) => {
    delete globalThis.IntersectionObserver;
    delete globalThis.MutationObserver;
    mount();
    click("https://app.cubtale.com/VTch", "cubtale-btn", { button: 1 });
    click("https://app.cubtale.com/VTch", "cubtale-btn", { defaultPrevented: true });
    assert.equal(events.length, 0);
    click("https://app.cubtale.com/VTch", "cubtale-btn");
    assert.deepEqual(events, [["event", "landing_cta_click", { link_id: "cubtale-btn" }]]);
  });
});
