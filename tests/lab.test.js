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
  const click = (id) => {
    assert.ok(get(id), id);
    get(id).click();
    assert.deepEqual(errors, []);
  };
  return { click, get, w };
}
test("quizzes allow retries and record each lesson once", () => {
  const { click, get, w } = open();
  lessons.forEach((l, i) => {
    click("tag" + i);
    click("quiz");
    click("a" + ((l[6] + 1) % l[5].length));
    assert.match(get("feedback").textContent, /Try again/);
    click("a" + l[6]);
    click("continue");
  });
  assert.match(get("progress").textContent, /8 \/ 8/);
  assert.ok(get("summary"));
  w.close();
});
test("swap, troubleshoot, persist, remove, rebuild", () => {
  const { click, get, w } = open();
  click("build");
  click("pick3");
  click("model1");
  assert.match(w.document.body.textContent, /ASUS recommends/);
  click("tag5");
  click("model1");
  assert.match(w.document.body.textContent, /Basic checks passed/);
  const next = open(w.localStorage.pcLab);
  next.click("build");
  assert.match(next.get("pick3").textContent, /4080/);
  next.w.close();
  click("pick2");
  click("remove");
  click("summary");
  assert.match(w.document.querySelector("dialog").textContent, /Missing/);
  click("close");
  click("reset");
  click("empty");
  for (let i = 0; i < 8; i++) {
    click("pick" + i);
    click("model0");
  }
  assert.match(w.document.body.textContent, /Basic checks passed/);
  w.close();
});

test("edit quotes, save, compare, undo, restore and filter", () => {
  const { click, get, w } = open();
  click("build");
  get("currency").value = "USD";
  get("currency").dispatchEvent(new w.Event("change"));
  click("prices");
  get("cost0").value = 100;
  get("budget").value = 900;
  w.document.querySelector("form").requestSubmit();
  assert.match(get("prices").textContent, /979/);
  click("saveBuild");
  click("close");
  click("pick3");
  click("fits");
  assert.equal(get("model1"), null);
  click("fits");
  click("model1");
  click("summary");
  assert.match(w.document.querySelector("table").textContent, /4080/);
  click("restore");
  assert.match(get("pick3").textContent, /4060/);
  click("undo");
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
test("currency changes preserve old builds, edits and optional parts", () => {
  const { click, get, w } = open(
    JSON.stringify({ done: [], parts: Array(8).fill(0) }),
  );
  click("build");
  assert.equal(get("currency").value, "PHP");
  assert.match(get("prices").textContent, /₱/);
  click("group1");
  click("pick10");
  click("model1");
  click("prices");
  get("cost10").value = "1999.95";
  w.document.querySelector("form").requestSubmit();
  for (const code of Object.keys(rates)) {
    get("currency").value = code;
    get("currency").dispatchEvent(new w.Event("change"));
    assert.equal(
      get("pick10").querySelectorAll("span")[1].textContent,
      currencyFor(code).money(currencyFor("PHP").usd(1999.95)),
    );
  }
  const next = open(w.localStorage.pcLab);
  next.click("build");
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
  click("build");
  click("pick3");
  get("search").value = "Arc B580";
  get("search").dispatchEvent(new w.Event("input"));
  assert.equal(w.document.querySelectorAll(".option").length, 1);
  click("inspect9");
  click("install");
  assert.match(get("pick3").textContent, /Arc B580/);
  click("group4");
  click("pick24");
  click("model1");
  click("summary");
  let file;
  w.URL.createObjectURL = (blob) => {
    file = blob;
    return "blob:test";
  };
  w.HTMLAnchorElement.prototype.click = () => {};
  click("download");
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
function walkBench(ids, factory = false) {
  const { click, get, w } = open(JSON.stringify({ done: [], parts: ids }));
  const list = procedure(resolve(ids), factory);
  const doc = w.document;
  click("assembly");
  assert.equal(w.location.hash, "#assembly");
  for (const s of list) {
    assert.equal(doc.querySelector("#workshop h1").textContent, s.title, s.id);
    assert.ok(get("advance").disabled);
    assert.equal(
      doc.querySelectorAll("#drawing .target").length,
      s.targets.length,
    );
    assert.doesNotMatch(get("drawing").innerHTML, /undefined|NaN/);
    const act = (i) => doc.querySelectorAll(".target")[i].click();
    if (s.correct != null) {
      act((s.correct + 1) % 3);
      assert.ok(get("advance").disabled);
      assert.equal(get("message").textContent, s.tip);
      click("hint");
      act(s.correct);
    } else {
      if (s.id === "safe") {
        act(1);
        assert.ok(get("advance").disabled);
        assert.equal(doc.querySelectorAll(".target.hit").length, 0);
      }
      for (let i = 0; i < s.targets.length; i++) {
        act(i);
        if (s.id === "posts" && i === 1) {
          click("undoAction");
          assert.equal(doc.querySelectorAll(".target.hit").length, 1);
          act(i);
          click("learn");
          click("assembly");
          assert.equal(doc.querySelectorAll(".target.hit").length, 2);
        }
      }
    }
    if (s.id === "film" && factory) click("coated");
    assert.equal(get("advance").disabled, false, s.id);
    click("advance");
  }
  assert.equal(doc.querySelector("#workshop h1").textContent, "Ready to run");
  click("build");
  click("assembly");
  assert.ok(get("again"));
  click("again");
  click("confirmRestart");
  assert.equal(doc.querySelector("#workshop h1").textContent, "Cut the power");
  assert.deepEqual(JSON.parse(w.localStorage.pcLab).parts, ids);
  w.close();
}
test("Assemble the starter PC from scratch, reject wrong ports and resume mid-step", () =>
  walkBench(starter));
test("Assembly adapts to liquid cooling, extra drives, a hub, lights and integrated graphics", () => {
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
  walkBench(ids, true);
});
test("Assembly can use starter hardware without overwriting an incomplete build", () => {
  const parts = starter.map(() => null);
  const { click, get, w } = open(JSON.stringify({ parts, done: [] }));
  click("build");
  click("startAssembly");
  assert.ok(get("practice"));
  click("practice");
  assert.ok(get("advance"));
  click("build");
  assert.deepEqual(JSON.parse(w.localStorage.pcLab).parts, parts);
  w.close();
});
test("Intel contact frame, dual GPU power, optional devices and PC assembly", () => {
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
  walkBench(ids);
});
test("AM4 air cooling and all motherboard mounting layouts", () => {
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
  walkBench(ids);
});
