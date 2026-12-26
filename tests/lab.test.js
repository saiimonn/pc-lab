import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";
import { lessons } from "../src/data.js";
import { models, assess, starter } from "../src/catalog.js";
test("all 388,800 configurations flag the relevant constraints", () => {
  let count = 0;
  const ids = starter.slice();
  function walk(i) {
    if (i < ids.length) {
      models[i].forEach((_, n) => {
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
