import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";
import { lessons } from "../src/data.js";
import { models, assess, starter } from "../src/catalog.js";
test("original 388,800 configurations flag the relevant constraints", () => {
  let count = 0;
  const ids = starter.slice();
  function walk(i) {
    if (i < 8) {
      models[i].slice(0, [9, 5, 6, 5, 6, 4, 4, 3][i]).forEach((_, n) => {
        ids[i] = n;
        walk(i + 1);
      });
      return;
    }
    const m = assess(ids),
      [c, b, r, g, s, p, t, f] = m.parts;
    const checks = [
      c.socket !== b.socket,
      b.ddr !== r.ddr,
      b.size === "ATX" && t.size === "mATX",
      g.length > t.gpuMax,
      f.height > t.coolerMax,
      g.recommended > p.capacity,
      c.watts + g.watts + 75 > p.capacity,
    ];
    assert.equal(m.errors.length, checks.filter(Boolean).length);
    assert.equal(m.spare, p.capacity - c.watts - g.watts - 75);
    count++;
  }
  walk(0);
  assert.equal(count, 388800);
  assert.equal(assess(starter).cost, 1058);
  assert.equal(assess(starter).clearance, 132.8);
  assert.equal(assess(starter.map(() => null)).load, null);
});
// Vue batches DOM updates and post-render focus changes in microtasks.
const flush = () => new Promise((resolve) => setImmediate(resolve));
test("offline distribution loads the guide and builder directly from disk", async () => {
  const errors = [];
  const console = new VirtualConsole();
  console.on("jsdomError", (e) => errors.push(e.message));
  const { window: w } = await JSDOM.fromFile("outputs/index.html", {
    resources: "usable",
    runScripts: "dangerously",
    virtualConsole: console,
    beforeParse(w) {
      w.HTMLCanvasElement.prototype.getContext = () => null;
    },
  });
  try {
    if (w.document.readyState !== "complete")
      await new Promise((resolve) =>
        w.addEventListener("load", resolve, { once: true }),
      );
    assert.deepEqual(errors, []);
    assert.ok(w.document.querySelector("#next"));
    w.document.querySelector("#build").click();
    await flush();
    assert.deepEqual(errors, []);
    assert.equal(w.document.querySelector("#currency").value, "PHP");
    assert.ok(w.document.querySelector("#prices svg path"));
  } finally {
    w.close();
  }
});

function open(saved) {
  const page = new JSDOM(readFileSync("outputs/index.html", "utf8"), {
    url: "https://lab.example/",
    runScripts: "outside-only",
    virtualConsole: new VirtualConsole(),
  });
  const w = page.window;
  // Exercise the accessible non-WebGL path in Node.
  w.HTMLCanvasElement.prototype.getContext = () => null;
  if (saved) w.localStorage.pcLab = saved;
  w.HTMLDialogElement.prototype.showModal ??= function () {
    this.open = true;
  };
  w.HTMLDialogElement.prototype.close ??= function () {
    this.open = false;
  };
  const errors = [];
  w.addEventListener("error", (e) => errors.push(e.message));
  w.eval(readFileSync("outputs/app.js", "utf8"));
  const get = (id) => w.document.getElementById(id);
  const click = async (id) => {
    assert.ok(get(id), id);
    get(id).click();
    await flush();
    assert.deepEqual(errors, []);
  };
  return { click, get, w };
}
test("each field guide lesson links straight to the next lesson and assembly", async () => {
  const { click, get, w } = open();
  for (const [i, l] of lessons.entries()) {
    await click("tag" + i);
    assert.equal(l.length, 4);
    assert.equal(get("quiz"), null);
    assert.ok(get("next") && get("practicePart"));
  }
  await click("practicePart");
  assert.ok(get("drawing"));
  w.close();
});
test("navigation closes the picker and shows the right help for the current page", async () => {
  const { click, get, w } = open();
  await click("build");
  await click("pick0");
  const changed = new Promise((resolve) =>
    w.addEventListener("hashchange", resolve, { once: true }),
  );
  w.location.hash = "assembly";
  await changed;
  await flush();
  assert.equal(get("search"), null);
  assert.ok(get("drawing"));
  for (const button of ["help", "manual"]) {
    await click(button);
    assert.equal(get("modalTitle").textContent, "Assembly manual");
    await click("close");
  }
  await click("learn");
  await click("help");
  assert.equal(get("modalTitle").textContent, "Using PC Lab");
  w.close();
});

test("swap, troubleshoot, persist, remove, rebuild", async () => {
  const { click, get, w } = open();
  await click("build");
  await click("pick3");
  await click("model1");
  assert.match(w.document.body.textContent, /ASUS recommends/);
  await click("tag5");
  await click("model1");
  assert.match(w.document.body.textContent, /Basic checks passed/);
  const next = open(w.localStorage.pcLab);
  await next.click("build");
  assert.match(next.get("pick3").textContent, /4080/);
  next.w.close();
  await click("pick2");
  await click("remove");
  await click("summary");
  assert.match(w.document.querySelector("dialog").textContent, /Missing/);
  await click("close");
  await click("reset");
  await click("empty");
  for (let i = 0; i < 8; i++) {
    await click("pick" + i);
    await click("model0");
  }
  assert.match(w.document.body.textContent, /Basic checks passed/);
  w.close();
});

test("edit quotes, save, compare, undo, restore and filter", async () => {
  const { click, get, w } = open();
  await click("build");
  get("currency").value = "USD";
  get("currency").dispatchEvent(new w.Event("change"));
  await flush();
  await click("prices");
  get("cost0").value = 100;
  get("budget").value = 900;
  w.document.querySelector("form").requestSubmit();
  await flush();
  assert.match(get("prices").textContent, /979/);
  await click("saveBuild");
  await click("close");
  await click("pick3");
  await click("fits");
  assert.equal(get("model1"), null);
  await click("fits");
  await click("model1");
  await click("summary");
  assert.match(w.document.querySelector("table").textContent, /4080/);
  await click("restore");
  assert.match(get("pick3").textContent, /4060/);
  await click("undo");
  assert.match(get("pick3").textContent, /4080/);
  w.close();
});

import { replica, disposeModel } from "../src/replica.js";
import { Box3, Vector3 } from "three";
import { currencyFor, rates } from "../src/currency.js";
test("all catalog models have valid geometry and price", () => {
  for (const [i, options] of models.entries())
    for (const [n, p] of options.entries()) {
      const mesh = replica(i, p);
      const size = new Box3().setFromObject(mesh).getSize(new Vector3());
      assert.ok(
        size.toArray().every((v) => v > 0 && Number.isFinite(v)),
        p.name,
      );
      disposeModel(mesh);
      const trial = starter.slice();
      trial[i] = n;
      const result = assess(trial);
      assert.ok(
        Number.isFinite(result.cost) && Number.isFinite(result.load),
        p.name,
      );
    }
});
test("currency changes preserve old builds, edits and optional parts", async () => {
  const { click, get, w } = open(
    JSON.stringify({ done: [], parts: Array(8).fill(0) }),
  );
  await click("build");
  assert.equal(get("currency").value, "PHP");
  assert.match(get("prices").textContent, /₱/);
  await click("group1");
  await click("pick10");
  await click("model1");
  await click("prices");
  get("cost10").value = "1999.95";
  w.document.querySelector("form").requestSubmit();
  await flush();
  for (const code of Object.keys(rates)) {
    get("currency").value = code;
    get("currency").dispatchEvent(new w.Event("change"));
    await flush();
    assert.equal(
      get("pick10").querySelectorAll("span")[1].textContent,
      currencyFor(code).money(currencyFor("PHP").usd(1999.95)),
    );
  }
  const next = open(w.localStorage.pcLab);
  await next.click("build");
  assert.equal(next.get("currency").value, "ZAR");
  assert.match(next.get("pick10").textContent, /WD Blue/);
  next.w.close();
  w.close();
});
test("integrated graphics, add-ons, desk power and radiator clearance", () => {
  const a = starter.slice();
  a[3] = 13;
  a[0] = 6;
  assert.ok(assess(a).errors.some((e) => e.message.includes("integrated")));
  a[0] = 12;
  assert.equal(assess(a).errors.length, 0);
  a[23] = 1;
  assert.equal(assess(a).load, 163);
  a[10] = 1;
  a[8] = 0;
  assert.equal(assess(a).storage, 6);
  assert.equal(assess(a).freeSlots, 0);
  a[3] = 1;
  a[6] = 3;
  a[7] = 3;
  assert.ok(assess(a).clearance < 0);
});
test("search, inspect and install an Arc card and export a peso quote", async () => {
  const { click, get, w } = open();
  await click("build");
  await click("pick3");
  get("search").value = "Arc B580";
  get("search").dispatchEvent(new w.Event("input"));
  await flush();
  assert.equal(w.document.querySelectorAll(".option").length, 1);
  await click("inspect9");
  await click("back");
  assert.equal(get("search").value, "Arc B580");
  assert.equal(w.document.querySelectorAll(".option").length, 1);
  await click("inspect9");
  await click("install");
  assert.match(get("pick3").textContent, /Arc B580/);
  await click("group4");
  await click("pick24");
  await click("model1");
  await click("summary");
  let file;
  w.URL.createObjectURL = (blob) => {
    file = blob;
    return "blob:test";
  };
  w.HTMLAnchorElement.prototype.click = () => {};
  await click("download");
  const reader = new w.FileReader();
  const data = await new Promise((resolve) => {
    reader.onload = () => resolve(reader.result);
    reader.readAsText(file);
  });
  assert.match(data, /"PHP"/);
  assert.match(data, /Arc B580/);
  assert.match(data, /Logitech G Pro X TKL/);
  assert.doesNotMatch(data, /undefined|NaN/);
  w.close();
});
import { procedure } from "../src/procedure.js";
import { resolve } from "../src/catalog.js";

async function drag(w, mode = "fit") {
  const doc = w.document;
  const host = doc.querySelector("#drawing");
  host.getBoundingClientRect = () => ({
    left: 0,
    top: 0,
    width: 720,
    height: 680,
  });
  const at = (selector) => {
    const el = host.querySelector(selector);
    return {
      clientX: parseFloat(el.style.left) * 7.2,
      clientY: parseFloat(el.style.top) * 6.8,
    };
  };
  const from = at(".grab"),
    to = at(".dropZone");
  for (const { clientX: x, clientY: y } of [from, to])
    assert.ok(x > 0 && x < 720 && y > 0 && y < 680, JSON.stringify({ x, y }));
  const emit = (event, point) =>
    host.dispatchEvent(
      new w.MouseEvent(event, { ...point, bubbles: true, button: 0 }),
    );
  emit("pointerdown", mode === "orbit" ? { clientX: 32, clientY: 230 } : from);
  const end =
    mode === "miss"
      ? { clientX: 5, clientY: 625 }
      : mode === "still"
        ? from
        : to;
  emit("pointermove", end);
  if (mode === "fit") assert.ok(host.querySelector(".dropZone.fit"));
  emit(mode === "cancel" ? "pointercancel" : "pointerup", end);
  await flush();
}
async function walkBench(ids, factory = false) {
  const { click, get, w } = open(JSON.stringify({ parts: ids }));
  const list = procedure(resolve(ids), factory);
  const doc = w.document;
  await click("assembly");
  assert.equal(w.location.hash, "#assembly");
  for (const s of list) {
    assert.equal(doc.querySelector("#workshop h1").textContent, s.title, s.id);
    assert.equal(get("advance"), null);
    assert.ok(!["pick", "tap"].includes(s.mode));
    if (s.id === "film" && factory) await click("coated");
    for (let i = 0; i < s.targets.length; i++) {
      const old = get("drawing");
      assert.ok(!old.querySelector("button"));
      assert.ok(!old.querySelector(".fit"));
      old.querySelector(".grab").click();
      old.querySelector(".dropZone").click();
      assert.equal(get("drawing"), old);
      if (i === 0 && ["open", "cpuFan", "paste"].includes(s.id)) {
        for (const m of ["still", "cancel", "miss", "orbit"]) {
          await drag(w, m);
          assert.equal(get("drawing"), old);
        }
      }
      await drag(w);
      assert.ok(get("drawing") !== old, s.id);
      if (s.id === "posts" && i === 1) {
        await click("undoAction");
        assert.match(doc.querySelector(".benchLabel").textContent, /Move 2 /);
        await drag(w);
        await click("learn");
        await click("assembly");
        assert.match(doc.querySelector(".benchLabel").textContent, /Move 3 /);
      }
    }
  }
  assert.equal(doc.querySelector("#workshop h1").textContent, "Ready to run");
  await click("build");
  await click("assembly");
  assert.ok(get("again"));
  await click("again");
  await click("confirmRestart");
  assert.equal(doc.querySelector("#workshop h1").textContent, "Open the case");
  assert.deepEqual(JSON.parse(w.localStorage.pcLab).parts, ids);
  w.close();
}
test("Assemble the starter PC from scratch, reject clicks and missed drops and resume mid-step", async () =>
  walkBench(starter));
test("Assembly adapts to liquid cooling, extra drives, a hub, lights and integrated graphics", async () => {
  const ids = starter.slice();
  ids[3] = 13;
  ids[7] = 4;
  ids[8] = 1;
  ids[9] = 0;
  ids[10] = 2;
  ids[11] = 2;
  ids[12] = 1;
  ids[13] = 1;
  ids[16] = 0;
  const list = procedure(resolve(ids), true);
  assert.ok(!list.some((s) => s.id === "gpu" || s.id === "paste"));
  assert.ok(list.some((s) => s.id === "pumpUsb"));
  await walkBench(ids, true);
});
test("Assembly can use starter hardware without overwriting an incomplete build", async () => {
  const parts = starter.map(() => null);
  const { click, get, w } = open(JSON.stringify({ parts, done: [] }));
  await click("build");
  await click("startAssembly");
  assert.ok(get("practice"));
  await click("practice");
  assert.ok(get("drawing"));
  await click("build");
  assert.deepEqual(JSON.parse(w.localStorage.pcLab).parts, parts);
  w.close();
});
test("Intel contact frame, dual GPU power, optional devices and PC assembly", async () => {
  const ids = starter.slice();
  ids[0] = 1;
  ids[1] = 1;
  ids[2] = 1;
  ids[3] = 6;
  ids[5] = 1;
  ids[7] = 3;
  for (let i = 11; i < ids.length; i++) ids[i] = 0;
  const steps = procedure(resolve(ids));
  assert.ok(steps.some((s) => s.id === "frame"));
  assert.ok(steps.some((s) => s.id === "gpuWire1"));
  assert.ok(steps.some((s) => s.id === "desk30"));
  assert.ok(assess(ids).errors.every((e) => e.advisory));
  await walkBench(ids);
});
test("AM4 air cooling and all motherboard mounting layouts", async () => {
  const ids = starter.slice();
  ids[0] = 9;
  ids[1] = 5;
  ids[2] = 1;
  ids[7] = 5;
  assert.equal(assess(ids).errors.length, 0);
  const plan = procedure(resolve(ids));
  assert.match(plan.find((s) => s.id === "lever").text, /underside pins/);
  assert.equal(plan.find((s) => s.id === "screws").targets.length, 9);
  assert.ok(plan.every((s) => s.id !== "frame"));
  await walkBench(ids);
});

test("keyboard assembly requires movement before release", async () => {
  const { w, click, get } = open();
  await click("assembly");
  const origin = get("drawing");
  const model = origin.querySelector(".grab");
  const goal = origin.querySelector(".dropZone");
  const key = (k) =>
    model.dispatchEvent(
      new w.KeyboardEvent("keydown", { key: k, bubbles: true }),
    );
  key("Enter");
  await flush();
  assert.equal(get("drawing"), origin);
  for (const [axis, factor, neg, pos] of [
    ["left", 7.2, "ArrowLeft", "ArrowRight"],
    ["top", 6.8, "ArrowUp", "ArrowDown"],
  ]) {
    const delta = Math.round(
      ((parseFloat(goal.style[axis]) - parseFloat(model.style[axis])) *
        factor) /
        35,
    );
    for (let i = 0; i < Math.abs(delta); i++) key(delta < 0 ? neg : pos);
  }
  assert.ok(goal.classList.contains("fit"));
  key("Enter");
  await flush();
  assert.ok(get("drawing") !== origin);
  assert.equal(w.document.activeElement, get("drawing").querySelector(".grab"));
  w.close();
});
test("previous practice resumes at the equivalent model after prompts were removed", async () => {
  const { w, click, get } = open();
  w.localStorage.setItem(
    "pcLab.assembly.v1." + starter.map((x) => x ?? "-").join("."),
    JSON.stringify({ pos: 7, factory: false, hits: [] }),
  );
  await click("assembly");
  assert.match(get("workshop").textContent, /Seat the CPU/);
  await drag(w);
  await click("undoAction");
  assert.match(get("workshop").textContent, /Seat the CPU/);
  w.close();
});

test("animation completes once and navigation cancels an in-flight placement", async () => {
  const { w, get, click } = open();
  const pending = new Map();
  let frame = 0;
  w.requestAnimationFrame = (fn) => {
    pending.set(++frame, fn);
    return frame;
  };
  w.cancelAnimationFrame = (n) => pending.delete(n);
  function tick(ms) {
    const tasks = [...pending.values()];
    pending.clear();
    for (const fn of tasks) fn(w.performance.now() + ms);
  }
  await click("assembly");
  const before = get("drawing");
  await drag(w);
  assert.ok(before.classList.contains("seating"));
  tick(450);
  assert.equal(get("drawing"), before);
  tick(1800);
  await flush();
  assert.match(get("workshop").textContent, /Move 2 \/ 2/);
  await drag(w);
  tick(400);
  await click("learn");
  tick(1700);
  await click("assembly");
  assert.match(get("workshop").textContent, /Move 2 \/ 2/);
  w.close();
});
test("reduced motion bypasses animated alignment and withdrawal", async () => {
  const { w, get, click } = open();
  w.requestAnimationFrame = () => {
    throw Error("unexpected motion");
  };
  w.matchMedia = () => ({ matches: true });
  await click("assembly");
  await drag(w);
  assert.match(get("workshop").textContent, /Move 2 \/ 2/);
  w.close();
});
