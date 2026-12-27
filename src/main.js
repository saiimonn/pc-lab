import { assembly } from "./assembly";
import { extraNames, groups, category } from "./extras";
import { rates, currencyFor } from "./currency";
import { preview } from "./replica";
import { computer } from "./model";
import { lessons } from "./data";
import { models, spec, starter, assess, resolve } from "./catalog";
import {
  ArrowRight,
  ArrowLeft,
  Plus,
  Minus,
  RotateCcw,
  Maximize,
  Minimize,
  Rotate3d,
  X,
  Check,
  ArrowUpRight,
  ChevronRight,
} from "lucide";
const icons = {
  ArrowRight,
  ArrowLeft,
  Plus,
  Minus,
  RotateCcw,
  Maximize,
  Minimize,
  Rotate3d,
  X,
  Check,
  ArrowUpRight,
  ChevronRight,
};
const $ = (s) => document.querySelector(s);
const icon = (name) =>
  `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${icons[
    name
  ]
    .map(
      ([tag, attrs]) =>
        `<${tag} ${Object.entries(attrs)
          .map(([k, v]) => `${k}="${v}"`)
          .join(" ")}/>`,
    )
    .join("")}</svg>`;
document
  .querySelectorAll("i")
  .forEach((el) => (el.outerHTML = icon(el.dataset.i)));
const button = (id, txt, cls = "") =>
  `<button id="${id}" class="${cls}">${txt}</button>`;
const bind = (id, fn) => ($("#" + id).onclick = fn);
const no = (n) => String(n + 1).padStart(2, "0");
const names = [
  "Processor",
  "Motherboard",
  "Memory",
  "Graphics card",
  "Storage",
  "Power supply",
  "Case",
  "CPU cooler",
];
names.push(...extraNames);
const subtitles = [
  "Central processing unit",
  "Main circuit board",
  "Random access memory",
  "Graphics processing unit",
  "Solid-state drive",
  "Power supply unit",
  "Computer chassis",
  "Air cooling",
];
const aside = $("aside"),
  dialog = $("dialog"),
  stage = $("#stage");
let currency = "PHP",
  section = 0;
const normalize = (ids) =>
  starter.map((_, i) => (i === 7 && ids.length === 7 ? 0 : (ids[i] ?? null)));
let current = 0,
  building = false,
  done = [],
  parts = starter.slice(),
  prices = {},
  budget = 1200,
  saved = null,
  undo = null;
try {
  const data = JSON.parse(localStorage.pcLab);
  if (data) {
    done = data.done;
    parts = normalize(data.parts);
    if (Object.hasOwn(rates, data.currency)) currency = data.currency;
    prices = data.prices || {};
    budget = data.budget ?? 1200;
    saved = data.saved || null;
    if (saved) saved.parts = normalize(saved.parts);
  }
} catch {}
let fx = currencyFor(currency);
const money = (n) => fx.money(n);
const currencyNames = new Intl.DisplayNames(["en"], { type: "currency" });
const price = (p) => prices[p.name] ?? p.price;
const save = () => {
  try {
    localStorage.pcLab = JSON.stringify({
      done,
      parts,
      prices,
      budget,
      saved,
      currency,
    });
  } catch {}
};
$("#tags").innerHTML = lessons
  .map(([name], i) =>
    button(
      "tag" + i,
      `<span>${no(i)}</span><img id="thumb${i}" alt=""><b>${name}</b>`,
    ),
  )
  .join("");
let view = () => {};
try {
  view = computer(stage, select);
} catch (e) {
  stage.classList.add("fallback");
  stage.insertAdjacentHTML(
    "afterbegin",
    "<p>WebGL is unavailable. Use the parts index below.</p>",
  );
}
let release;
function cleanup() {
  release?.();
  release = null;
}
dialog.addEventListener("close", cleanup);
function modal(title, body) {
  cleanup();
  dialog.innerHTML = `<div class="row"><h2 id="modalTitle">${title}</h2>${button("close", icon("X"))}</div>${body}`;
  bind("close", () => dialog.close());
  $("#close").ariaLabel = "Close";
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.onclick = (e) => {
  const b = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < b.left ||
      e.clientX > b.right ||
      e.clientY < b.top ||
      e.clientY > b.bottom)
  )
    dialog.close();
};
function select(i) {
  if (building) {
    picker(i);
    return;
  }
  current = i;
  render();
  if (stage.classList.contains("big")) full();
  if (innerWidth < 801) {
    $("#tag" + current).scrollIntoView?.({
      inline: "center",
      block: "nearest",
    });
    window.scrollTo?.(0, 0);
  }
}
function menu() {
  modal(
    "Field guide",
    names
      .slice(0, 8)
      .map((name, i) =>
        button(
          "lesson" + i,
          no(i) +
            " / " +
            name +
            icon(done.includes(i) ? "Check" : "ArrowUpRight"),
          "item",
        ),
      )
      .join(""),
  );
  names.slice(0, 8).forEach((_, i) =>
    bind("lesson" + i, () => {
      dialog.close();
      if (building) navigate("learn");
      select(i);
    }),
  );
}
function quiz() {
  const l = lessons[current];
  modal(
    "Knowledge check",
    `<p>${l[4]}</p>${l[5].map((a, i) => button("a" + i, a, "item")).join("")}<p role="status" id="feedback"></p>`,
  );
  l[5].forEach((_, i) =>
    bind("a" + i, () => {
      const reason = l[3][[2, 1, 1, 1, 0, 0, 1, 1][current]][1];
      if (i !== l[6]) {
        $("#feedback").textContent = "Try again. " + reason;
        return;
      }
      if (!done.includes(current)) done.push(current);
      render();
      modal(
        "Correct",
        `<p>${reason}</p>${button("continue", (done.length === 8 ? "Open PC builder" : "Next unfinished lesson") + icon("ArrowRight"), "primary")}`,
      );
      bind("continue", () => {
        dialog.close();
        if (done.length === 8) {
          navigate("build");
        } else
          select(
            lessons
              .map((_, i) => (current + i + 1) % 8)
              .find((i) => !done.includes(i)),
          );
      });
    }),
  );
}
function lesson() {
  const [name, , desc, topics] = lessons[current];
  aside.innerHTML = `<article><div class="kicker"><b></b> Lesson ${no(current)} / 08</div>
 <h1 class="n${current}">${names[current]}</h1><div class="sub">${subtitles[current]}</div><p class="lead">${desc}</p>
 <div class="gloss">${topics.map(([head, body]) => `<div><strong>${head}</strong><span>${body}</span></div>`).join("")}</div>
 <div class="actions">${button("quiz", (done.includes(current) ? "Passed · retry" : "Quick check") + icon("ArrowUpRight"), "primary")}${button("next", (current === 7 ? "Build a PC" : "Next lesson") + icon("ArrowRight"))}</div></article>`;
  bind("quiz", quiz);
  bind("next", () => {
    if (current === 7) {
      navigate("build");
    } else select(current + 1);
  });
  $("#pin").textContent = name + " ↗";
}
const issueList = (m) =>
  m.errors.map((e) => `<p class="warning">${e.message}</p>`).join("");
const status = (m) =>
  m.errors.length
    ? m.errors.length +
      " fit or power warning" +
      (m.errors.length === 1 ? "" : "s")
    : m.count < 8
      ? m.count + " / 8 installed"
      : "Basic checks passed";
function change(next) {
  undo = { parts, prices: { ...prices } };
  parts = next;
  dialog.close();
  render();
}
function picker(i) {
  section = category(i);
  modal(
    names[i],
    `<input type="search" id="search" placeholder="Search models or specs" aria-label="Search models or specs"><div class="row filter"><label><input type="checkbox" id="fits"> Hide new conflicts</label><select aria-label="Sort models" id="sort"><option value="default">Catalog order</option><option value="low">Lowest price</option><option value="high">Highest price</option></select></div><div id="options"></div>${parts[i] != null ? button("remove", "Remove part", "link") : ""}`,
  );
  function choices() {
    const list = models[i]
      .map((p, n) => {
        const trial = parts.slice();
        trial[i] = n;
        const result = assess(trial, prices);
        const warnings = result.errors.filter((e) => i === e.a || i === e.b);
        return { p, n, result, warnings };
      })
      .filter(
        (x) =>
          (!$("#fits").checked || !x.warnings.length) &&
          (x.p.name + " " + spec[i](x.p))
            .toLowerCase()
            .includes($("#search").value.trim().toLowerCase()),
      );
    const order = $("#sort").value;
    if (order !== "default")
      list.sort(
        (a, b) => (price(a.p) - price(b.p)) * (order === "low" ? 1 : -1),
      );
    $("#options").innerHTML =
      list
        .map(({ p, n, result, warnings }) => {
          const delta = result.cost - assess(parts, prices).cost;
          return (
            '<div class="option">' +
            button(
              "model" + n,
              `<div>${parts[i] === n ? "✓ " : ""}${p.name}<small>${spec[i](p)}</small><small>Build ${money(result.cost)} ${delta ? "(" + (delta > 0 ? "+" : "") + money(delta) + ")" : ""}${result.load ? " · ~" + result.load + " W" : ""}${result.cost > budget ? " · over budget" : ""}</small>${issueList({ errors: warnings })}</div><b>${money(price(p))}</b>`,
              "item " + (parts[i] === n ? "picked" : ""),
            ) +
            `<button id="inspect${n}" class="inspect" aria-label="Preview ${p.name} in 3D">3D ↗</button>` +
            "</div>"
          );
        })
        .join("") ||
      "<p>No matching models. Try a different search or clear the filter.</p>";
    list.forEach(({ n, p, result, warnings }) =>
      bind("inspect" + n, () => {
        modal(
          p.name,
          `<div id="replica"></div><small>Drag to rotate · illustrative 3D model</small><p>${spec[i](p)}</p><small>Build total ${money(result.cost)}${result.cost > budget ? " · over budget" : ""}</small>${issueList({ errors: warnings })}<div class="actions">${button("install", "Use for " + money(price(p)), "primary")}${button("back", "Back to list")}</div>`,
        );
        bind("back", () => picker(i));
        bind("install", () => {
          const next = parts.slice();
          next[i] = n;
          change(next);
        });
        try {
          release = preview($("#replica"), i, p);
        } catch {
          $("#replica").textContent = "3D preview requires WebGL 2.";
        }
      }),
    );
    list.forEach(({ n }) =>
      bind("model" + n, () => {
        const next = parts.slice();
        next[i] = n;
        change(next);
      }),
    );
  }
  $("#search").oninput = $("#sort").onchange = $("#fits").onchange = choices;
  choices();
  if ($("#remove"))
    bind("remove", () => {
      const next = parts.slice();
      next[i] = null;
      change(next);
    });
}
function editPrices() {
  const rows = resolve(parts);
  modal(
    "Budget & prices",
    `<p>Enter store quotes in ${currency}. ECB rates from 24 Dec 2026. Defaults are examples, excluding shipping, tax and software. Edits follow each model.</p><form><label class="item">Budget <input id="budget" type="number" min="0" max="999999999999" step=".01" required value="${fx.local(budget)}"></label>${rows.map((p, i) => (p && rows.findIndex((v) => v?.name === p.name) === i ? `<label class="item">${p.name}<input id="cost${i}" type="number" min="0" max="999999999999" step=".01" required value="${fx.local(price(p))}"></label>` : "")).join("")}<button class="primary">Apply prices</button></form>`,
  );
  $("form").onsubmit = (e) => {
    e.preventDefault();
    if (fx.local(budget) !== $("#budget").valueAsNumber)
      budget = fx.usd($("#budget").valueAsNumber);
    rows.forEach((p, i) => {
      const input = $("#cost" + i);
      if (p && input && input.valueAsNumber !== fx.local(price(p)))
        prices[p.name] = fx.usd(input.valueAsNumber);
    });
    dialog.close();
    render();
  };
}
const unit = (v, u) => (v == null ? "—" : v + " " + u);
function metrics(m) {
  const [c, , r, g, , p] = m.parts;
  return {
    "Parts total": money(m.cost),
    "Selected extras": m.parts.slice(8).filter(Boolean).length,
    "Desk setup": money(
      m.parts.reduce(
        (sum, item, i) =>
          sum +
          (category(i) === 4 && item ? (m.prices[item.name] ?? item.price) : 0),
        0,
      ),
    ),
    "CPU cores / threads": c ? c.cores + " / " + c.threads : "—",
    "System memory": unit(r?.gb, "GB"),
    "Video memory": g?.integrated ? "Shared" : unit(g?.vram, "GB"),
    "Internal storage": unit(m.storage, "TB"),
    "Free M.2 SSD slots": m.freeSlots ?? "—",
    "Estimated load": unit(m.load, "W"),
    "PSU capacity": unit(p?.capacity, "W"),
    "Power margin": unit(m.spare, "W"),
    "GPU vendor PSU target": unit(g?.recommended, "W"),
    "GPU space left": unit(m.clearance, "mm"),
    "Cooler space left": unit(m.height, "mm"),
  };
}
function summary() {
  const m = assess(parts, prices),
    old = saved && assess(saved.parts, saved.prices);
  const stats = metrics(m),
    prev = old && metrics(old);
  const row = (key, value, before) =>
    `<tr><th scope="row">${key}</th>${old ? `<td>${before}</td>` : ""}<td class="${old && value !== before ? "changed" : ""}">${value}</td></tr>`;
  modal(
    old ? "Compare builds" : "Build report",
    `<div class="row actions">${button("snapshot", old ? "Replace saved build" : "Save for comparison", "primary")}${old ? button("restore", "Restore saved") : ""}${button("download", "Export CSV", "link")}</div>
 <p>${status(m)} · ${money(Math.abs(budget - m.cost))} ${budget >= m.cost ? "under" : "over"} budget</p>${issueList(m)}
 <table><thead><tr><th>Measure</th>${old ? "<th>Saved</th>" : ""}<th>Current</th></tr></thead><tbody>${Object.entries(
   stats,
 )
   .map(([k, v]) => row(k, v, prev?.[k]))
   .join(
     "",
   )}${m.parts.map((p, i) => (i < 8 || p || old?.parts[i] ? row(names[i], p?.name || (i < 8 ? "Missing" : "—"), old?.parts[i]?.name || "—") : "")).join("")}</tbody></table>
 <p class="fine">Load estimate = CPU allowance (${unit(m.parts[0]?.watts, "W")}) + reference graphics power (${unit(m.parts[3]?.watts, "W")}) + 75 W base + ${m.optionalWatts} W for add-ons and pumps. CPU allowances use AMD package budgets or Intel maximum turbo power. Actual draw depends on settings and workload. GPU maker recommendations are separate.</p>
 <p class="fine">Before buying, verify BIOS support, memory profiles, cooling performance, PSU connectors, mounting hardware and cable space. A 240 mm radiator is modeled on top except in the Q300L, where it reduces front clearance. Check available headers, expansion lanes and fan mounts. Model shapes are illustrative.</p>`,
  );
  bind("snapshot", () => {
    saved = { parts: parts.slice(), prices: { ...prices } };
    save();
    render();
    summary();
  });
  if (old)
    bind("restore", () => {
      change(saved.parts.slice());
      prices = { ...saved.prices };
      render();
    });
  bind("download", () => {
    const rows = [
      ["Part", "Model", "Specification", currency],
      ...m.parts
        .map((p, i) =>
          i >= 8 && !p
            ? null
            : [
                names[i],
                p?.name || "Missing",
                p ? spec[i](p) : "",
                p ? fx.local(price(p)) : "",
              ],
        )
        .filter(Boolean),
      [],
      ...Object.entries(stats),
      ["Budget " + currency, fx.local(budget)],
      ["ECB 2026-12-24", currency + " per USD", fx.rate],
      ["Status", status(m)],
      ...m.errors.map((e) => ["Warning", e.message]),
      [
        "Notes",
        "Example or custom prices. Estimated load includes 75 W overhead plus applicable add-ons. Verify specifications before purchase.",
      ],
    ];
    const a = document.createElement("a");
    a.download = "pc-lab.csv";
    a.href = URL.createObjectURL(
      new Blob(
        [
          rows
            .map((row) =>
              row
                .map((v) => '"' + String(v).replaceAll('"', '""') + '"')
                .join(","),
            )
            .join("\r\n"),
        ],
        { type: "text/csv" },
      ),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
}
function builder() {
  const m = assess(parts, prices);
  aside.innerHTML = `<article><div class="row"><h1>Your build</h1><div class="controls"><select id="currency" aria-label="Currency" title="${currencyNames.of(currency)}">${Object.keys(
    rates,
  )
    .map(
      (code) =>
        `<option value="${code}" ${code === currency ? "selected" : ""} title="${currencyNames.of(code)}">${code}</option>`,
    )
    .join("")}</select>${button("reset", "Reset", "link")}</div></div>
 <div class="row budget">${button("prices", money(m.cost) + " / " + money(budget) + icon("ArrowUpRight"))}<span>${money(Math.abs(budget - m.cost))} ${m.cost > budget ? "over" : "left"}</span></div>
 <small>${currency} · Example prices · ECB 24 Dec 2026. Select total to edit.</small>
 <div class="row verdict"><strong>${status(m)}</strong>${undo ? button("undo", "Undo", "link") : ""}</div>${issueList(m)}
 <div class="groups">${groups.map((g, k) => button("group" + k, g + (k ? " · " + m.parts.filter((v, j) => v && category(j) === k).length : ""), section === k ? "selected" : "")).join("")}</div>
 <small>${section ? "Optional add-ons" : "Core components"} · Use 3D ↗ in the list to inspect a model.</small>
 ${m.parts.map((p, i) => button("pick" + i, `<span>${lessons[i]?.[0] ?? names[i]}</span><b>${p?.name || "Choose model"}</b><span>${p ? money(price(p)) : "+"}</span>${icon("ChevronRight")}`, "part " + (section === category(i) ? "" : "off ") + (m.errors.some((e) => [e.a, e.b].includes(i)) ? "bad" : ""))).join("")}
 <div class="actions">${button("summary", (saved ? "Compare builds" : "Build report") + icon("ArrowUpRight"), "primary")}${button("saveBuild", saved ? "Update saved" : "Save build")}${button("startAssembly", "Assemble →")}</div></article>`;
  $("#metrics").innerHTML = [
    ["Est. load", unit(m.load, "W")],
    ["PSU margin", unit(m.spare, "W")],
    ["GPU space", unit(m.clearance, "mm")],
    ["Cooler space", unit(m.height, "mm")],
  ]
    .map(([k, v]) => `<div>${k}<b>${v}</b></div>`)
    .join("");
  $("#currency").onchange = (e) => {
    currency = e.target.value;
    fx = currencyFor(currency);
    render();
  };
  groups.forEach((_, k) =>
    bind("group" + k, () => {
      section = k;
      builder();
    }),
  );
  models.forEach((_, i) => bind("pick" + i, () => picker(i)));
  bind("startAssembly", () => navigate("assembly"));
  bind("prices", editPrices);
  bind("summary", summary);
  bind("saveBuild", () => {
    if (saved) {
      summary();
      return;
    }
    saved = { parts: parts.slice(), prices: { ...prices } };
    render();
    summary();
  });
  if (undo)
    bind("undo", () => {
      parts = undo.parts;
      prices = undo.prices;
      undo = null;
      render();
    });
  bind("reset", () => {
    modal(
      "Reset build",
      button("starter", "Restore starter build", "item") +
        button("empty", "Remove all parts", "item"),
    );
    bind("empty", () => change(starter.map(() => null)));
    bind("starter", () => change(starter.slice()));
  });
}
function render() {
  const assembling = location.hash === "#assembly";
  document.body.classList.toggle("assembling", assembling);
  $("#workshop").hidden = !assembling;
  $("#assembly").classList.toggle("on", assembling);
  if (assembling) {
    $("#learn").classList.remove("on");
    $("#build").classList.remove("on");
    $("#progress").textContent = "Assembly";
    assembly(parts, modal, () => navigate("build"));
    return;
  }
  $("#workshop").replaceChildren();

  save();
  document.body.classList.toggle("building", building);
  $("#progress").innerHTML = `<span>${done.length} / 8</span> checks`;
  $("#learn").classList.toggle("on", !building);
  $("#build").classList.toggle("on", building);
  lessons.forEach((_, i) => {
    const el = $("#tag" + i);
    el.className =
      (!building && current === i ? "active " : "") +
      (building && parts[i] == null ? "missing" : "");
    el.querySelector("span").textContent = building
      ? parts[i] == null
        ? "+"
        : no(i)
      : done.includes(i)
        ? "✓"
        : no(i);
  });
  building ? builder() : lesson();
  view("select", building ? -1 : current, building ? parts : starter);
}
function route() {
  if (dialog.open) dialog.close();
  building = location.hash === "#build";
  render();
}
function navigate(to) {
  const hash = "#" + to;
  if (location.hash === hash) return route();
  history.pushState(null, "", hash);
  route();
}
window.addEventListener("popstate", route);
bind("assembly", () => navigate("assembly"));
bind("learn", () => navigate("learn"));
bind("build", () => navigate("build"));
bind("progress", menu);
bind("help", () => {
  if (document.body.classList.contains("assembling") && $("#manual"))
    return $("#manual").click();
  modal(
    "Using PC Lab",
    "<p>Pick a part below or click it in the tower. Drag to rotate. Isolate pulls one component out for a closer look. The cooler is hidden during most lessons so the CPU is visible.</p><p>Pass a quick check to mark a lesson complete. Open PC builder at any time to swap parts, set a budget and save a build for comparison. Your work stays in this browser.</p><p>The report explains power estimates and fit checks. Choose Assembly to practice installing your parts. Always check the exact manufacturer specifications before ordering.</p>",
  );
});
lessons.forEach((_, i) => bind("tag" + i, () => select(i)));
for (const id of ["plus", "minus", "home", "assembled"])
  bind(id, () => view(id));
bind("pin", () => view("solo"));
bind("solo", () => view("solo"));
bind("explode", () => view("spread"));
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
route();
document.fonts?.ready.then(() => view("redraw"));
