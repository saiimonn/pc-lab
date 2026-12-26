import { computer } from "./model";
import { lessons, models, conflicts } from "./data";
import {
  BookOpen,
  Wrench,
  CircleHelp,
  Box,
  Layers,
  Tags,
  Rotate3d,
  Minus,
  Plus,
  RotateCcw,
  Maximize,
  Minimize,
  Cpu,
  MemoryStick,
  CircuitBoard,
  Gpu,
  HardDrive,
  PlugZap,
  PcCase,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Check,
  Grid2x2,
  Gauge,
  Component,
  Lightbulb,
  CircleCheck,
  TriangleAlert,
  X,
  List,
  Trash2,
} from "lucide";
const icons = {
  BookOpen,
  Wrench,
  CircleHelp,
  Box,
  Layers,
  Tags,
  Rotate3d,
  Minus,
  Plus,
  RotateCcw,
  Maximize,
  Minimize,
  Cpu,
  MemoryStick,
  CircuitBoard,
  Gpu,
  HardDrive,
  PlugZap,
  PcCase,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Check,
  Grid2x2,
  Gauge,
  Component,
  Lightbulb,
  CircleCheck,
  TriangleAlert,
  X,
  List,
  Trash2,
};
const symbols = [
  "Cpu",
  "CircuitBoard",
  "MemoryStick",
  "Gpu",
  "HardDrive",
  "PlugZap",
  "PcCase",
];
const $ = (s) => document.querySelector(s);
function icon(name) {
  return (
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    icons[name]
      .map(
        ([tag, attrs]) =>
          "<" +
          tag +
          " " +
          Object.entries(attrs)
            .map(([k, v]) => k + '="' + v + '"')
            .join(" ") +
          "/>",
      )
      .join("") +
    "</svg>"
  );
}
document
  .querySelectorAll("i")
  .forEach((el) => (el.outerHTML = icon(el.dataset.i)));
const button = (id, txt, cls = "") =>
  '<button class="' + cls + '" id="' + id + '">' + txt + "</button>";
let current = 0,
  building = false,
  done = [],
  parts = Array(7).fill(0);
try {
  const state = JSON.parse(localStorage.pcLab);
  if (state) {
    done = state.done;
    parts = state.parts;
  }
} catch {}
const aside = $("aside"),
  dialog = $("dialog"),
  stage = $("#stage");
$("#tags").innerHTML = lessons
  .map(([name], i) => button("tag" + i, name))
  .join("");
let view = () => {};
try {
  view = computer(stage, select);
} catch (e) {
  console.error(e);
  stage.classList.add("fallback");
  stage.insertAdjacentHTML(
    "afterbegin",
    '<div class="notice">Enable WebGL for the 3D view. Select a component to continue.</div>',
  );
}
function select(i) {
  current = i;
  render();
  if (building) picker(i);
  else if (stage.classList.contains("big")) full();
}
const bind = (id, fn) => ($("#" + id).onclick = fn);
function modal(title, body) {
  dialog.innerHTML =
    '<div class="row"><h2>' +
    title +
    "</h2>" +
    button("close", icon("X")) +
    "</div>" +
    body;
  bind("close", () => dialog.close());
  $("#close").ariaLabel = "Close";
  if (!dialog.open) dialog.showModal();
}
dialog.onclick = (e) => {
  const box = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < box.left ||
      e.clientX > box.right ||
      e.clientY < box.top ||
      e.clientY > box.bottom)
  )
    dialog.close();
};
function menu() {
  modal(
    "Lessons",
    lessons
      .map((l, i) =>
        button(
          "lesson" + i,
          icon(symbols[i]) +
            l[1] +
            icon(done.includes(i) ? "CircleCheck" : "ChevronRight"),
          "item",
        ),
      )
      .join(""),
  );
  lessons.forEach((_, i) =>
    bind("lesson" + i, () => {
      dialog.close();
      building = false;
      select(i);
    }),
  );
}
function quiz() {
  const l = lessons[current];
  modal(
    "Quick check",
    "<p>" +
      l[4] +
      "</p>" +
      l[5].map((a, i) => button("a" + i, a, "item")).join("") +
      '<p role="status" id="feedback"></p>',
  );
  l[5].forEach((a, i) =>
    bind("a" + i, () => {
      if (i !== l[6]) {
        $("#feedback").textContent =
          "Try again. " + l[3][[2, 1, 1, 1, 0, 0, 1][current]][1];
        return;
      }
      if (!done.includes(current)) done.push(current);
      render();
      modal(
        "Correct!",
        "<p>" +
          l[5][i] +
          " is right. You’ve completed " +
          done.length +
          " of 7 lessons.</p>" +
          button(
            "continue",
            done.length === 7 ? "Open PC Builder" : "Next unfinished lesson",
            "primary",
          ),
      );
      bind("continue", () => {
        dialog.close();
        if (done.length === 7) {
          building = true;
          render();
        } else
          select(
            Array.from({ length: 7 }, (_, i) => (current + 1 + i) % 7).find(
              (n) => !done.includes(n),
            ),
          );
      });
    }),
  );
}
function lesson() {
  const [name, title, desc, topics] = lessons[current];
  aside.innerHTML =
    '<article><div class="row"><strong class="eyebrow">LESSON 0' +
    (current + 1) +
    " <em>/ 07</em></strong>" +
    button("all", icon("List") + "All lessons" + icon("ChevronDown")) +
    '</div><div class="steps">' +
    lessons
      .map(
        (_, i) =>
          '<b class="' +
          (i === current ? "active" : done.includes(i) ? "done" : "") +
          '"></b>',
      )
      .join("") +
    '</div><div class="title"><span>' +
    icon(symbols[current]) +
    "</span><h1>" +
    title +
    "</h1></div><p>" +
    desc +
    "</p><hr><h3>Key concepts</h3>" +
    topics
      .map(
        ([head, body], i) =>
          '<div class="topic">' +
          icon(["Grid2x2", "Gauge", "Component"][i]) +
          "<div><strong>" +
          head +
          "</strong><p>" +
          body +
          "</p></div></div>",
      )
      .join("") +
    button(
      "quiz",
      icon(done.includes(current) ? "CircleCheck" : "Lightbulb") +
        (done.includes(current) ? "Quick check passed" : "Quick check") +
        icon("ChevronRight"),
      "check",
    ) +
    "</article><footer>" +
    button("prev", icon("ArrowLeft"), "back") +
    button(
      "next",
      (current === 6 ? "Open PC Builder" : "Next lesson") + icon("ArrowRight"),
      "primary",
    ) +
    "</footer>";
  bind("all", menu);
  bind("quiz", quiz);
  $("#prev").disabled = current === 0;
  $("#prev").ariaLabel = "Previous lesson";
  bind("prev", () => select(current - 1));
  bind("next", () => {
    if (current === 6) {
      building = true;
      render();
    } else select(current + 1);
  });
}
function picker(i) {
  modal(
    lessons[i][1],
    models[i]
      .map(([name, spec], n) => {
        const trial = parts.slice();
        trial[i] = n;
        const warnings = conflicts(trial).filter(
          ([a, b]) => i === a || i === b,
        );
        return button(
          "model" + n,
          "<div>" +
            name +
            "<small>" +
            spec +
            "</small>" +
            warnings
              .map((w) => '<small class="warn">' + w[2] + "</small>")
              .join("") +
            "</div>" +
            (parts[i] === n ? icon("Check") : ""),
          "item " + (parts[i] === n ? "picked" : ""),
        );
      })
      .join("") +
      (parts[i] != null
        ? button("remove", icon("Trash2") + "Remove part", "remove")
        : ""),
  );
  const save = (n) => {
    parts[i] = n;
    dialog.close();
    render();
  };
  models[i].forEach((_, n) => bind("model" + n, () => save(n)));
  if ($("#remove")) bind("remove", () => save(null));
}
function builder() {
  const errors = conflicts(parts),
    count = parts.filter((n) => n != null).length;
  aside.innerHTML =
    '<article><div class="row"><h1>PC Builder</h1>' +
    button("reset", "Reset") +
    '</div><p>Swap a model to see how it fits your build.</p><div class="status ' +
    (errors.length ? "warn" : "") +
    '">' +
    icon(
      errors.length ? "TriangleAlert" : count === 7 ? "CircleCheck" : "Box",
    ) +
    (errors.length
      ? errors.length +
        " compatibility " +
        (errors.length === 1 ? "issue" : "issues")
      : count === 7
        ? "All basic checks passed"
        : count + " of 7 parts installed") +
    "</div>" +
    errors.map((w) => '<p class="warning">' + w[2] + "</p>").join("") +
    models
      .map((opts, i) =>
        button(
          "pick" + i,
          icon(symbols[i]) +
            "<div><small>" +
            lessons[i][0] +
            "</small>" +
            (opts[parts[i]]?.[0] || "Choose model") +
            "</div>" +
            icon(
              errors.some(([a, b]) => a === i || b === i)
                ? "TriangleAlert"
                : "ChevronRight",
            ),
          "item",
        ),
      )
      .join("") +
    "<small>Illustrative model. Checks cover CPU socket, RAM type, board size, GPU length and recommended PSU wattage. Verify cooling, BIOS, connectors and clearances before buying.</small></article><footer>" +
    button("summary", "View build summary" + icon("ArrowRight"), "primary") +
    "</footer>";
  models.forEach((_, i) => bind("pick" + i, () => select(i)));
  bind("reset", () => {
    modal(
      "Reset build?",
      button("starter", "Restore starter PC", "item") +
        button("empty", "Remove all parts", "item"),
    );
    for (const id of ["starter", "empty"])
      bind(id, () => {
        parts.fill(id === "empty" ? null : 0);
        dialog.close();
        render();
      });
  });
  bind("summary", () =>
    modal(
      "Build summary",
      "<p>" +
        $(".status").textContent +
        "</p>" +
        errors.map((w) => '<p class="warning">' + w[2] + "</p>").join("") +
        models
          .map(
            (opts, i) =>
              '<div class="summary"><strong>' +
              lessons[i][0] +
              "</strong> · " +
              (opts[parts[i]]?.[0] || "Missing") +
              "<small>" +
              (opts[parts[i]]?.[1] || "") +
              "</small></div>",
          )
          .join(""),
    ),
  );
}
function render() {
  try {
    localStorage.pcLab = JSON.stringify({ done, parts });
  } catch {}
  $("#progress").innerHTML =
    '<b style="--pct:' +
    (done.length / 7) * 100 +
    '%"></b>' +
    done.length +
    " / 7 <span>completed</span>";
  $("#learn").classList.toggle("on", !building);
  $("#build").classList.toggle("on", building);
  lessons.forEach((_, i) => {
    const t = $("#tag" + i);
    t.className =
      (!building && current === i ? "active " : "") +
      (building && parts[i] == null ? "missing" : "");
  });
  building ? builder() : lesson();
  view("select", building ? -1 : current, building ? parts : Array(7).fill(0));
}
bind("learn", () => {
  building = false;
  render();
});
bind("build", () => {
  building = true;
  render();
});
bind("progress", menu);
bind("help", () =>
  modal(
    "Explore PC Lab",
    "<p>Drag the PC to rotate it. Use + and − to zoom. Choose Exploded to separate parts, then select a label to learn about it.</p><p>Pass each quick check to track your progress. You can open PC Builder at any time and try mismatched parts to see why they conflict.</p><p>The cooler and side cover are omitted for visibility. Model shapes are illustrative. Your build and progress stay in this browser.</p>",
  ),
);
lessons.forEach((_, i) => bind("tag" + i, () => select(i)));
for (const id of ["plus", "minus", "home"]) bind(id, () => view(id));
for (const id of ["assembled", "explode"])
  bind(id, () => {
    if (!$("#" + id).classList.contains("on")) {
      for (const k of ["assembled", "explode"])
        $("#" + k).classList.toggle("on");
      view("spread");
    }
  });
bind("labels", () => {
  stage.classList.toggle("hidden");
  view("redraw");
});
function full() {
  const big = stage.classList.toggle("big");
  $("#full").innerHTML = icon(big ? "Minimize" : "Maximize");
  $("#full").title = big ? "Exit expanded view" : "Expand view";
}
bind("full", full);
document.onkeydown = (e) => {
  if (e.key === "Escape" && !dialog.open && stage.classList.contains("big"))
    full();
};
render();
document.fonts?.ready.then(() => view("redraw"));
