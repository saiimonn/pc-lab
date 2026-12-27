import { assess, starter } from "./catalog";
import { phases, procedure } from "./procedure";
import { workbench } from "./workbench";

const pad = (n) => String(n).padStart(2, "0");
const $ = (s) => document.querySelector(s);
const button = (id, label, cls = "", disabled = false) =>
  `<button id="${id}" class="${cls}" ${disabled ? "disabled" : ""}>${label}</button>`;
const listen = (id, fn) => {
  const el = $("#" + id);
  if (el) el.onclick = fn;
};
const links = [
  [
    "Intel · Building a PC",
    "https://www.intel.com/content/www/us/en/gaming/resources/how-to-build-a-gaming-pc.html",
  ],
  ["MSI · Assembly guide", "https://www.msi.com/Landing/how-to-build-a-pc"],
  [
    "ASUS · Socket installation",
    "https://www.asus.com/us/support/faq/1047659/",
  ],
  [
    "Kingston · M.2 storage",
    "https://www.kingston.com/unitedkingdom/en/blog/personal-storage/install-m2-ssd",
  ],
  [
    "Noctua · Starter cooler",
    "https://cdn.noctua.at/media/noctua_nh_u12s_redux_manual_en_web.pdf",
  ],
  [
    "Noctua · NT-H2 paste",
    "https://cdn.noctua.at/media/noctua_nt_h2_3.5g_am5_edition_manual_en_web.pdf",
  ],
  [
    "ARCTIC · Liquid Freezer III",
    "https://support.arctic.de/liquid-freezer-iii-240",
  ],
  [
    "NZXT · Pump monitoring",
    "https://support.nzxt.com/hc/en-us/articles/39794094728219-Should-I-connect-the-3-pin-fan-connector-on-the-Kraken-to-CPU-FAN-or-AIO-PUMP-CPU-OPT",
  ],
  [
    "Corsair · PSU connections",
    "https://assets.corsair.com/image/upload/v1697839967/documents/psu/49_002690_AA_WW_RMe_Series_Web_QSG_F.pdf",
  ],
  [
    "MSI · RGB voltages",
    "https://us.msi.com/support/technical_details/MB_SPEC_RGB",
  ],
];
export function assembly(ids, modal, goBuilder) {
  const host = $("#workshop"),
    dialog = $("dialog");
  const selected = assess(ids);
  let sample = false,
    release;
  const view = { pitch: 0.22, yaw: -0.3 };
  const advisories = selected.errors.filter((e) => e.advisory);
  const problems = selected.errors
    .filter((e) => !e.advisory)
    .map((e) => e.message);
  if (selected.count < 8)
    problems.unshift(
      "Choose all eight core components, including a graphics option.",
    );
  if (problems.length) {
    host.innerHTML = `<div class="blocker"><div class="kicker"><b></b>Assembly check</div><h1>Check your parts</h1><p>${problems.join(" ")}</p><div class="actions">${button("fixBuild", "Edit build →", "primary")}${button("practice", "Use starter PC")}</div><small>Practice leaves your selected parts and prices unchanged.</small></div>`;
    listen("fixBuild", goBuilder);
    listen("practice", () => {
      sample = true;
      begin(starter);
    });
  } else begin(ids);
  return () => release?.();
  function begin(config) {
    const { parts } = assess(config);
    const suffix = config.map((n) => n ?? "-").join(".");
    const key = "pcLab.assembly.v2." + suffix;
    const fresh = () => ({ pos: 0, hits: [], factory: false });
    let state = fresh();
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved) state = saved;
      else {
        // The first workbench saved offsets, including the now-retired prompts.
        const old = JSON.parse(
          localStorage.getItem("pcLab.assembly.v1." + suffix),
        );
        if (Number.isInteger(old?.pos) && old.pos >= 0) {
          state.factory = !!old.factory;
          const plan = procedure(parts, state.factory);
          let offset = 2,
            airflow = false;
          for (const st of plan) {
            if (
              st.id === "psu" ||
              st.id === "display" ||
              (st.id === "sink" && state.factory)
            )
              offset++;
            if (!airflow && /^(fanFit|hub|case)/.test(st.id)) {
              offset++;
              airflow = true;
            }
            if (
              st.phase === 5 &&
              plan.find((x) => x.phase === 5) === st &&
              !parts[6].name.includes("Q300L")
            )
              offset++;
            if (st.id === "os") offset += 2;
            if (offset >= old.pos) break;
            if (!st.id.startsWith("fanFit") && st.id !== "refit") offset++;
            state.pos++;
          }
        }
      }
    } catch {}
    const plan = () => procedure(parts, state.factory);
    let steps = plan();
    if (
      !Number.isInteger(state.pos) ||
      state.pos < 0 ||
      state.pos > steps.length ||
      typeof state.factory !== "boolean" ||
      !Array.isArray(state.hits) ||
      state.hits.length >= (steps[state.pos]?.targets.length ?? 1) ||
      state.hits.some((h, i) => h !== i)
    ) {
      state = fresh();
      steps = plan();
    }
    const remember = () => {
      try {
        localStorage.setItem(key, JSON.stringify(state));
      } catch {}
    };
    function reset() {
      modal(
        "Restart assembly?",
        `<p>Clear practice progress for this configuration? Your parts list and prices stay unchanged.</p>${button("confirmRestart", "Restart from step 1", "primary")}`,
      );
      listen("confirmRestart", () => {
        dialog.close();
        state = fresh();
        steps = plan();
        draw();
      });
    }
    function jump(pos) {
      state.pos = pos;
      state.hits = [];
      if (pos <= steps.findIndex((s) => s.id === "film")) {
        state.factory = false;
        steps = plan();
      }
      draw();
      if (innerWidth <= 800) host.scrollIntoView?.({ block: "start" });
      else $(".workCopy").scrollTop = 0;
    }
    function instructions() {
      modal(
        "Assembly manual",
        `<p>Drag the marked 3D model onto the orange ring. Each successful drop saves your work and advances automatically. Drag elsewhere to turn the view. Undo reverses one move.</p><p>Keyboard users can Tab to the model, move it with arrow keys, then press Enter to release. Hold Shift for finer control. Escape returns the model.</p>
 <p>Use the exact manuals for a real build. Mounts, sockets, pin locations, cables, paste and screw counts differ. Switch off and unplug before working inside the case. Never open a PSU.</p>${links.map(([name, url]) => `<a class="item" href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join("")}`,
      );
    }
    function draw(focus = false) {
      release?.();
      remember();
      const s = steps[state.pos],
        finished = !s,
        hits = state.hits,
        completed = state.pos;
      const seen = new Set(steps.slice(0, completed).map((st) => st.id));
      const has = (id) => seen.has(id);
      const counter = `${completed} / ${steps.length}`;
      const timeline = phases
        .map((name, i) => {
          const first = steps.findIndex((st) => st.phase === i),
            last = steps.findLastIndex((st) => st.phase === i);
          return button(
            "phase" + i,
            `<span>${completed > last ? "✓" : pad(i + 1)}</span>${name}`,
            i === s?.phase ? "active" : completed > last ? "passed" : "",
            first > state.pos,
          );
        })
        .join("");
      const heading = `<div class="benchHead"><button id="contents">${sample ? "Starter PC" : "Steps"} · ${counter} ☰</button><div>${button("manual", "Manual ↗")}${button("restart", "Restart")}</div></div><div class="meter"><b style="width:${(100 * completed) / steps.length}%"></b></div>`;
      const bench = '<div id="drawing"></div>';
      if (finished) {
        host.innerHTML = `<section class="workCopy">${heading}<div class="workText"><div class="kicker"><b></b>POST passed · simulation</div><h1>Ready to run</h1><p>${parts[0].name} · ${parts[2].gb} GB RAM · ${parts[3].name}</p><p>All ${steps.length} steps completed. After installing the OS on a real PC, install official drivers and updates, then check temperatures and stability.</p><div class="actions">${button("returnBuild", "View build →", "primary")}${button("again", "Practice again")}</div></div></section><div class="bench">${bench}</div>`;
        if (sample) $("#returnBuild").textContent = "Back to my build →";
        listen("returnBuild", goBuilder);
        listen("again", reset);
      } else {
        const item =
          s.id === "input"
            ? [parts[24]?.name, parts[25]?.name].filter(Boolean).join(" · ")
            : parts[s.index]?.name;
        const mark = s.targets[hits.length][2];
        const prompt =
          s.mode === "driver"
            ? "Drag the screwdriver to the marked screw."
            : s.mode === "paste"
              ? "Drag the syringe to the marked spot."
              : s.mode === "plug"
                ? "Drag the connector to the marked port."
                : s.mode === "slide" && !(s.id === "mains" && !hits.length)
                  ? "Slide the highlighted piece to the ring."
                  : `Drag the ${s.tool.toLowerCase()} to the ring.`;
        host.innerHTML = `<section class="workCopy">${heading}<div class="workText">
 <div class="kicker"><b></b>${phases[s.phase]} / Step ${pad(state.pos + 1)}</div>
 <h1>${s.title}</h1>${item ? `<strong class="benchItem">${item}</strong>` : ""}
 <p>${s.text}</p>${s.id === "open" && !sample && advisories.length ? `<small>${advisories.map((a) => a.message).join(" ")}</small>` : ""}
 <div class="toolRow"><span id="message" role="status">${prompt} ${mark ? `<b>${mark}</b>` : ""}</span></div>
 ${s.id === "film" ? `<div class="pasteOptions"><strong>Practice surface</strong><label><input type="radio" name="surface" id="clean" ${state.factory ? "" : "checked"}> Clean surfaces · apply fresh paste</label><label><input type="radio" name="surface" id="coated" ${state.factory ? "checked" : ""}> Factory paste · skip application</label><small>${parts[7].name.includes("redux") || parts[7].name.includes("Kraken") ? "This cooler normally ships with paste. Choose clean surfaces to practice a reinstallation." : "Inspect the base and use the path that matches your cooler."}</small></div>` : ""}
 <div class="workActions">${button("undoAction", "↶ Undo", "", !hits.length && !state.pos)}<small>Drag empty space to rotate</small></div>
 </div></section><div class="bench"><div class="benchLabel">${s.tool} <span>Move ${hits.length + 1} / ${s.targets.length}</span></div>${bench}<small>Practice layout · Follow your hardware manuals</small></div>`;
        listen("undoAction", () => {
          if (hits.length) hits.pop();
          else if (state.pos > 0) {
            state.pos--;
            state.hits = steps[state.pos].targets.slice(0, -1).map((_, i) => i);
          }
          draw();
        });
        for (const id of ["clean", "coated"])
          if ($("#" + id))
            $("#" + id).onchange = () => {
              state.factory = id === "coated";
              steps = plan();
              draw();
            };
      }
      release = workbench(
        $("#drawing"),
        s,
        parts,
        has,
        hits,
        (i, keyboard) => {
          hits.push(i);
          if (hits.length === s.targets.length) {
            state.pos++;
            state.hits = [];
          }
          draw(keyboard);
          if (!state.hits.length) $(".workCopy").classList.add("reveal");
        },
        (text) => {
          $("#message").textContent = text;
          $("#message").classList.add("alert");
        },
        view,
      );
      if (focus)
        ($(".grab") || $("#returnBuild"))?.focus({ preventScroll: true });
      host.insertAdjacentHTML(
        "beforeend",
        `<div class="timeline">${timeline}</div>`,
      );
      function rewind(n) {
        if (n < state.pos) {
          modal(
            "Replay from here?",
            `<p>This rewinds the simulation to step ${n + 1}. Later steps will need to be done again.</p>${button("confirmReplay", "Replay", "primary")}`,
          );
          listen("confirmReplay", () => {
            dialog.close();
            jump(n);
          });
        } else dialog.close();
      }
      phases.forEach((_, i) =>
        listen("phase" + i, () =>
          rewind(steps.findIndex((st) => st.phase === i)),
        ),
      );
      listen("manual", instructions);
      listen("restart", reset);
      listen("contents", () => {
        modal(
          "Assembly steps",
          steps
            .map((st, i) =>
              button(
                "goStep" + i,
                `${pad(i + 1)} / ${st.title} ${i < completed ? "✓" : ""}`,
                "item",
                i > state.pos,
              ),
            )
            .join(""),
        );
        steps.forEach((_, i) => listen("goStep" + i, () => rewind(i)));
      });
    }
    draw();
  }
}
