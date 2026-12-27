import { assess, starter } from "./catalog";
import { phases, procedure, mountingPoints } from "./procedure";
import { diagram, toolIcon } from "./bench-art";

const pad = (n) => String(n).padStart(2, "0");
const $ = (s) => document.querySelector(s);
const hasChoice = (s) => s.correct != null;
const required = (s) => (hasChoice(s) ? 1 : s.targets.length);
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
  let sample = false;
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
    return;
  }
  begin(ids);
  function begin(config) {
    const { parts } = assess(config),
      spots = mountingPoints(parts[1]);
    const key = "pcLab.assembly.v1." + config.map((n) => n ?? "-").join(".");
    const fresh = () => ({ pos: 0, hits: [], factory: false });
    let state = fresh();
    try {
      state = JSON.parse(localStorage.getItem(key)) || state;
    } catch {}
    const plan = () => procedure(parts, state.factory);
    let steps = plan();
    if (
      !Number.isInteger(state.pos) ||
      state.pos < 0 ||
      state.pos > steps.length ||
      !Array.isArray(state.hits) ||
      state.hits.some(
        (h, i) =>
          !Number.isInteger(h) ||
          !steps[state.pos]?.targets[h] ||
          state.hits.indexOf(h) !== i ||
          (hasChoice(steps[state.pos]) && steps[state.pos].correct !== h),
      )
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
        `<p>Clear practice progress for this configuration? The parts list, prices and quizzes stay unchanged.</p>${button("confirmRestart", "Restart from step 1", "primary")}`,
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
        `<p>Practice with a simplified layout. Drag the item to a target or tap a target directly. You can also use Tab and Enter. Turn every screw, then advance. Undo reverses one action.</p>
 <p>Use the exact manuals for a real build. Mounts, sockets, pin locations, cables, paste and screw counts differ. Switch off and unplug before working inside the case. Never open a PSU.</p>${links.map(([name, url]) => `<a class="item" href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join("")}`,
      );
    }
    function draw(focus = false) {
      remember();
      const s = steps[state.pos],
        finished = !s;
      const hits = state.hits,
        ready = finished || hits.length === required(s);
      const completed = state.pos + Number(ready && !finished);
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
      const bench = `<div id="drawing">${diagram(s || { scene: "case" }, has, parts, spots, ready)}</div>`;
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
        const prompt =
          s.mode === "pick"
            ? "Select the best answer."
            : s.mode === "plug"
              ? "Drag the plug or tap the matching port."
              : s.mode === "driver"
                ? "Tap each screw or drag the driver to it."
                : s.mode === "paste"
                  ? "Drag the syringe or tap the paste marks."
                  : s.mode === "tap"
                    ? "Tap the marked points in order."
                    : "Drag the part or tap a marked point.";
        const msg = ready
          ? "Step complete."
          : s.mode === "tap"
            ? prompt + " " + s.targets[hits.length][2] + "."
            : prompt;
        host.innerHTML = `<section class="workCopy">${heading}<div class="workText">
 <div class="kicker"><b></b>${phases[s.phase]} / Step ${pad(state.pos + 1)}</div>
 <h1>${s.title}</h1>${item ? `<strong class="benchItem">${item}</strong>` : ""}
 <p>${s.text}</p>${s.id === "safe" && !sample && advisories.length ? `<small>${advisories.map((a) => a.message).join(" ")}</small>` : ""}
 <div class="toolRow">${s.mode === "pick" || s.mode === "tap" ? "" : `<button id="held" aria-label="${s.tool}" ${ready ? "disabled" : ""}>${toolIcon(s.mode)}${s.tool}</button>`}<span id="message" role="status">${msg}</span></div>
 ${s.id === "film" && ready ? `<div class="pasteOptions"><strong>Practice surface</strong><label><input type="radio" name="surface" id="clean" ${state.factory ? "" : "checked"}> Clean surfaces · apply fresh paste</label><label><input type="radio" name="surface" id="coated" ${state.factory ? "checked" : ""}> Factory paste · skip application</label><small>${parts[7].name.includes("redux") || parts[7].name.includes("Kraken") ? "This cooler normally ships with paste. Choose clean surfaces to practice a reinstallation." : "Inspect the base and use the path that matches your cooler."}</small></div>` : ""}
 <div class="workActions">${button("undoAction", "↶ Undo", "", !hits.length && state.pos === 0)}${button("hint", "Hint", "", ready)}${button("advance", state.pos === steps.length - 1 ? "Finish →" : "Next step →", "primary", !ready)}</div>
 </div></section><div class="bench"><div class="benchLabel">${s.mode === "pick" ? "Check your understanding" : "Interactive diagram"} <span>${hits.length} / ${required(s)}</span></div>${bench}<small>Practice layout · Follow your exact hardware manuals</small></div>`;
        const drawing = $("#drawing");
        const targets = s.targets.map(([x, y, label], i) => {
          const used = hits.includes(i),
            choice = hasChoice(s);
          if (["board", "ram"].includes(s.scene)) {
            x = x * 1.45 - 70;
            y = y * 1.45 - 44;
          }
          const el = document.createElement("button");
          el.className = "target " + s.mode + (used ? " hit" : "");
          el.style.left = x / 6.2 + "%";
          el.style.top = y / 5.2 + "%";
          el.ariaLabel = label || s.tool + " " + (i + 1);
          el.title = el.ariaLabel;
          el.disabled = used || ready;
          el.textContent = choice
            ? s.mode === "plug"
              ? used
                ? "✓"
                : ""
              : label
            : used
              ? s.mode === "driver"
                ? "+"
                : s.mode === "paste"
                  ? ""
                  : "✓"
              : s.mode === "driver"
                ? "＋"
                : s.mode === "tap"
                  ? i + 1
                  : "↓";
          if (s.mode === "paste" && used && x !== 310)
            el.classList.add("smallDot");
          if (["open", "close", "screws", "gpuLock"].includes(s.id) && ready)
            el.hidden = true;
          el.onclick = () => act(i);
          drawing.append(el);
          return el;
        });
        function feedback(text) {
          $("#message").textContent = text;
          $("#message").classList.add("alert");
        }
        function act(i) {
          if (hits.includes(i) || ready) return;
          if (hasChoice(s) && i !== s.correct) {
            targets[i].classList.add("wrong");
            feedback(s.tip);
            return;
          }
          if (
            (s.mode === "tap" || s.id === "tension" || s.id === "screws") &&
            i !== hits.length
          ) {
            feedback(
              "Use the highlighted order. " +
                (s.targets[hits.length][2] ||
                  "Work across opposite positions."),
            );
            targets[hits.length].classList.add("show");
            return;
          }
          hits.push(i);
          draw(true);
        }
        const next = () =>
          targets[
            s.correct ?? s.targets.findIndex((_, i) => !hits.includes(i))
          ];
        if (!ready && !hasChoice(s)) next()?.classList.add("show");
        listen("hint", () => {
          next()?.classList.add("show");
          feedback(
            s.tip ||
              s.targets[hits.length]?.[2] ||
              "Use the highlighted point.",
          );
        });
        listen("undoAction", () => {
          if (hits.length) {
            hits.pop();
            draw();
          } else jump(state.pos - 1);
        });
        listen("advance", () => {
          if (ready) jump(state.pos + 1);
        });
        for (const id of ["clean", "coated"])
          if ($("#" + id))
            $("#" + id).onchange = () => {
              state.factory = id === "coated";
              steps = plan();
              remember();
            };
        const held = $("#held");
        if (held && !ready) {
          held.onclick = () => {
            if (!hasChoice(s)) next()?.focus({ preventScroll: true });
          };
          held.onpointerdown = (e) => {
            if (e.button !== 0) return;
            const ghost = held.cloneNode(true);
            ghost.removeAttribute("id");
            ghost.className = "carried";
            ghost.setAttribute("aria-hidden", "true");
            document.body.append(ghost);
            held.setPointerCapture(e.pointerId);
            function move(e) {
              ghost.style.left = e.clientX + "px";
              ghost.style.top = e.clientY + "px";
            }
            move(e);
            held.onpointermove = move;
            held.onlostpointercapture = () => {
              ghost.remove();
              held.onpointermove = null;
            };
            held.onpointerup = (e) => {
              ghost.remove();
              const n = targets.findIndex((t) => {
                const b = t.getBoundingClientRect();
                return (
                  e.clientX >= b.left - 4 &&
                  e.clientX <= b.right + 4 &&
                  e.clientY >= b.top - 4 &&
                  e.clientY <= b.bottom + 4
                );
              });
              if (n >= 0) act(n);
              else if (
                !held.contains(document.elementFromPoint(e.clientX, e.clientY))
              )
                feedback("Drop on a marked point, or tap the point directly.");
            };
          };
        }
        if (focus)
          (ready ? $("#advance") : next())?.focus({ preventScroll: true });
      }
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
