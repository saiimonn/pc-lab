import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";
import { conflicts, models, lessons } from "../src/data.js";
test("all model combinations agree with the displayed specifications", () => {
  const builds = models.reduce(
    (list, opts) => list.flatMap((b) => opts.map((_, i) => [...b, i])),
    [[]],
  );
  assert.equal(builds.length, 288);
  for (const build of builds) {
    const [cpu, board, ram, gpu, , psu, tower] = build.map(
      (n, i) => models[i][n][1],
    );
    const expected = [
      !board.includes(cpu.split(" ")[0]),
      !board.includes(ram.split(" ")[0]),
      board.endsWith("· ATX") && !tower.startsWith("ATX"),
      parseFloat(gpu.split(" · ")[1]) > parseFloat(tower.split(" · ")[1]),
      parseInt(gpu.split(" · ")[2]) > parseInt(psu),
    ];
    const issues = conflicts(build);
    assert.equal(issues.length, expected.filter(Boolean).length, build.join());
  }
  assert.deepEqual(conflicts(Array(7).fill(null)), []);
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
  assert.match(get("progress").textContent, /7 \/ 7/);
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
  assert.match(w.document.body.textContent, /All basic checks passed/);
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
  for (let i = 0; i < 7; i++) {
    click("pick" + i);
    click("model0");
  }
  assert.match(w.document.body.textContent, /All basic checks passed/);
  w.close();
});
