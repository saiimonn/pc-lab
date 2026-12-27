const steel = "#848782",
  carbon = "#30322f",
  ink = "#171918",
  white = "#f3edde",
  orange = "#ff6028",
  gold = "#d9ac60";
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const rect = (x, y, w, h, c, r = 2) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot = (x, y, r, c) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const line = (d, c = steel, w = 2) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const label = (x, y, t, size = 12, c = white) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c}" font-family="Mono,monospace">${t}</text>`;
const screw = (x, y, r = 7) =>
  dot(x, y, r + 2, ink) +
  dot(x, y, r, steel) +
  line(
    `M${x - r * 0.6} ${y}h${r * 1.2}M${x} ${y - r * 0.6}v${r * 1.2}`,
    ink,
    r * 0.26,
  );
function fan(x, y, r, powered = false) {
  return `<g transform="translate(${x},${y}) scale(${r / 50})">${rect(-51, -51, 102, 102, ink, 7) + dot(0, 0, 48, powered ? orange : steel) + dot(0, 0, 45, "#0b0d0c")}
 <g class="${powered ? "spinning" : ""}">${repeat(9, (i) => `<path transform="rotate(${i * 40})" fill="url(#blade)" d="M0 -10Q-6 -35 18 -39Q34 -34 36 -22Q19 -24 9 0Z"/>`)}</g>
 ${dot(0, 0, 15, ink) + dot(0, 0, 11, carbon) + dot(0, 0, 4, powered ? orange : steel)}</g>`;
}
function chip(x, y, side, brand, paste) {
  return `<g transform="translate(${x} ${y}) scale(${side / 100})">${rect(-50, -50, 100, 100, "#25473b") + rect(-44, -44, 88, 88, "url(#al)", 5) + label(0, 2, brand, 16, carbon) + label(0, 17, "PC LAB  /  01", 6, carbon)}
 <path fill="${gold}" d="M-49 49v-9l9 9Z"/>${paste ? dot(0, 0, 10, "#848589") : ""}</g>`;
}
function board(has, parts, spots) {
  const h = parts[1].size === "ATX" ? 288 : 252;
  let art = rect(120, 68, 285, h + 13, "#252925", 3);
  art += repeat(29, (i) => line(`M${128 + i * 9} 75v${h - 6}`, "#474942", 0.9));
  art += repeat(60, (i) =>
    rect(
      131 + (i % 15) * 17,
      106 + Math.floor(i / 15) * 52,
      7,
      12,
      i % 3 ? ink : steel,
    ),
  );
  art +=
    rect(119, 104, 34, 107, "url(#al)") +
    repeat(13, (i) => rect(123, 109 + 7 * i, 26, 4, carbon));
  art +=
    rect(180, 95, 110, 22, ink) +
    repeat(11, (i) => rect(183 + i * 10, 98, 6, 16, steel));
  art += rect(196, 123, 88, 85, steel) + rect(202, 129, 76, 73, "url(#pins)");
  if (has("cpu"))
    art += chip(
      240,
      165,
      74,
      parts[0].socket === "LGA1700" ? "intel" : "RYZEN",
      has("paste"),
    );
  if (has("bracket"))
    for (const x of [182, 295])
      art +=
        rect(x - 6, 120, 12, 89, "url(#al)") +
        screw(x, 126, 4) +
        screw(x, 202, 4);
  for (let i = 0; i < 4; i++) {
    const x = 311 + i * 19,
      filled = (i === 1 && has("ramA2")) || (i === 3 && has("ramB2"));
    art +=
      rect(x - 6, 102, 13, 124, ink) +
      rect(x - 3, 107, 6, 114, filled ? orange : steel) +
      label(x, 95, ["A1", "A2", "B1", "B2"][i], 10);
  }
  for (const [i, y] of [
    [4, 239],
    [8, 295],
  ]) {
    art += rect(165, y - 11, 147, 24, ink) + rect(304, y - 11, 5, 24, gold);
    if (has("ssd" + i))
      art +=
        rect(174, y - 10, 128, 20, "#43494a") +
        label(244, y + 4, "NVMe  " + parts[i].tb + " TB", 10) +
        (has("retain" + i) ? screw(176, y, 4) : "");
  }
  art +=
    rect(145, 259, 223, 13, steel) +
    rect(148, 263, 215, 4, ink) +
    rect(340, 277, 49, 29, carbon) +
    label(365, 295, "PCIe", 10);
  for (const [x, y] of spots)
    art += has("screws") ? screw(x, y) : dot(x, y, 7, gold) + dot(x, y, 4, ink);
  if (has("sink"))
    art += parts[7].rad
      ? dot(240, 165, 49, ink) +
        dot(240, 165, 42, steel) +
        dot(240, 165, 37, carbon) +
        label(240, 169, "PUMP") +
        line("M252 135 Q385 69 305 45 M266 142 Q409 68 325 45", ink, 10)
      : fan(240, 165, 53, has("start"));
  if (has("gpu"))
    art +=
      rect(95, 250, parts[3].length * 0.85 + 40, 58, ink, 5) +
      rect(110, 257, 134, 3, orange) +
      label(
        211,
        285,
        parts[3].name.includes("Arc")
          ? "INTEL ARC"
          : parts[3].name.includes("Radeon")
            ? "RADEON"
            : "GEFORCE RTX",
        17,
      );
  if (has("brace")) art += rect(371, 308, 9, 64, steel);
  if (has("gpuLock")) art += screw(99, 256) + screw(99, 299);
  for (let i = 16; i <= 20; i++)
    if (has("card" + i)) art += rect(100, 306 + (i - 16) * 10, 151, 10, steel);
  return art;
}
function chassis(has, parts, spots) {
  let art =
    rect(62, 27, 494, 477, "#161714", 13) +
    rect(71, 33, 474, 456, "#494c45", 7) +
    rect(81, 48, 452, 425, "#262724");
  art += rect(96, 55, 323, 315, "#383934") + rect(103, 64, 304, 298, "#30322f");
  for (const y of [85, 201, 317]) art += rect(421, y - 22, 25, 74, ink, 11);
  art +=
    repeat(7, (i) => rect(86, 234 + i * 18, 26, 10, steel)) +
    repeat(22, (i) => rect(94 + i * 17, 29, 11, 5, steel));
  if (has("posts"))
    for (const [x, y] of spots) art += dot(x, y, 9, gold) + dot(x, y, 4, ink);
  if (has("mount")) art += board(has, parts, spots);
  if (has("psu"))
    art +=
      rect(83, 379, 200, 97, ink, 5) +
      rect(101, 395, 163, 61, carbon) +
      label(182, 431, parts[5].capacity + " W", 20);
  if (has("route"))
    art += line("M284 431 Q437 443 433 312 L432 92 Q434 41 185 51", ink, 15);
  if (has("hub"))
    art += rect(402, 269, 49, 45, ink) + label(426, 295, "HUB", 10);
  if (has("eps")) art += line("M185 51 L160 50 L160 80", steel, 9);
  if (has("atx")) art += line("M430 192 Q383 209 396 140", steel, 13);
  if (has("gpuWire0"))
    art +=
      line("M315 280 Q335 369 428 361", ink, 15) +
      line("M315 280 Q335 369 428 361", steel, 2);
  for (let i = 9; i <= 10; i++)
    if (has("drive" + i))
      art +=
        rect(i === 9 ? 403 : 331, 385, 60, 83, steel) +
        label(i === 9 ? 433 : 361, 430, i === 9 ? "SSD" : "HDD", 12, ink);
  if (has("rad"))
    art += parts[6].name.includes("Q300L")
      ? rect(450, 74, 82, 323, ink) + fan(491, 245, 40)
      : rect(163, 37, 183, 24, ink) +
        repeat(29, (i) => rect(168 + i * 6, 39, 2, 19, steel));
  for (const [j, y] of [114, 240, 366].entries())
    if (j !== 1 || has("fans0")) art += fan(491, y, 45, has("start"));
  if (has("caseExhaust")) art += line("M491 311 Q436 308 402 281", orange, 3);
  if (has("caseIntake")) art += line("M483 159 Q468 221 400 224", orange, 3);
  if (has("cpuFan")) art += line("M274 149Q298 121 296 83", orange, 3);
  if (has("audio")) art += line("M147 306 Q149 365 451 361", steel, 4);
  if (has("usb")) art += line("M392 245 Q465 236 463 71", ink, 7);
  if (has("sw")) art += line("M383 322 Q458 333 454 60 L510 48", steel, 3);
  if (has("ties"))
    for (const y of [101, 247, 392]) art += rect(416, y, 27, 5, white);
  if (has("light")) art += rect(535, 60, 4, 400, orange);
  if (!has("panel") || has("close"))
    art +=
      rect(76, 39, 462, 433, "#101719b8", 5) +
      line("M122 451 L388 52 M146 451 L412 52", "#ffffff17", 10);
  if (!has("open") || has("close")) art += screw(83, 54) + screw(83, 459);
  return (
    art + dot(508, 43, 11, ink) + dot(508, 43, 6, has("start") ? orange : steel)
  );
}
function socket(has, parts) {
  const printed = parts[0].socket === "LGA1700" ? "intel" : "RYZEN";
  let s =
    rect(60, 32, 500, 435, carbon, 14) + rect(118, 51, 384, 394, "#20241e", 14);
  s += repeat(24, (i) => rect(80, 49 + i * 17, 22, 12, steel));
  s +=
    rect(169, 100, 282, 292, "url(#al)", 7) +
    rect(181, 114, 258, 264, ink) +
    rect(193, 130, 234, 232, "url(#pins)");
  s += label(310, 81, parts[0].socket + "   /   CPU SOCKET", 15);
  if (has("cpu")) s += chip(310, 246, 230, printed, false);
  if (!has("frame"))
    s += line(
      has("lever") && !has("lock")
        ? "M445 113L532 50"
        : "M445 113L445 379L414 379",
      white,
      6,
    );
  s += '<path fill="#fdb948" d="M157 391v-22l-22 22Z"/>';
  if (has("frame")) s += line("M187 119H433V373H187Z", carbon, 21);
  if (has("bracket"))
    for (const x of [141, 478])
      s +=
        rect(x - 10, 109, 20, 270, "url(#al)") +
        screw(x, 125, 8) +
        screw(x, 363, 8);
  return s;
}
function power(has, step) {
  const on = step.id === "mains" ? has("mains") : !has("safe");
  return (
    rect(71, 102, 478, 305, ink, 14) +
    rect(88, 120, 444, 267, "url(#mesh)") +
    rect(146, 173, 160, 125, carbon, 10) +
    rect(160, 188, 132, 95, ink, 13) +
    repeat(3, (i) => rect(186 + 36 * i, i === 1 ? 205 : 237, 9, 25, silver)) +
    rect(370, 171, 94, 130, black, 7) +
    rect(382, 180, 70, 111, carbon) +
    label(417, 217, "I", 26) +
    label(417, 270, "O", 26) +
    label(310, 359, "AC INPUT   /   POWER SUPPLY", 14) +
    (on
      ? rect(166, 190, 121, 99, "#444642", 13) + line("M226 246v234", ink, 28)
      : "")
  );
}
const black = ink,
  silver = steel;
function ports(step, done) {
  const sockets = {
    CPU_FAN: 4,
    SYS_FAN: 4,
    "RGB 12V": 4,
    "ARGB 5V": 3,
    CPU_PWR: 8,
    "PCIe 6+2": 8,
    "ATX 24": 24,
    "16-pin GPU": 16,
    "USB 3.x": 20,
    "USB 2.0": 10,
    HD_AUDIO: 10,
    F_PANEL: 10,
    "Fan hub": 4,
    "Node PRO": 3,
    EPS: 8,
    PCIe: 8,
  };
  const port = (name, x, y) => {
    const n = name === "ARGB 5V" ? 4 : sockets[name] || 2,
      cols = n <= 4 ? n : n / 2,
      size = Math.min(20, 124 / cols);
    let inside = repeat(n, (i) =>
      (name === "ARGB 5V" && i === 2) ||
      (name === "USB 2.0" && i === 4) ||
      (name === "HD_AUDIO" && i === 8) ||
      (name === "USB 3.x" && i === 9)
        ? ""
        : rect(
            x - (size * cols) / 2 + (i % cols) * size + 1,
            y + (n <= 4 ? -0.5 : Math.floor(i / cols) - 1) * size + 1,
            size - 2,
            size - 2,
            black,
          ) +
          dot(
            x - (size * cols) / 2 + ((i % cols) + 0.5) * size,
            y + (n <= 4 ? 0 : Math.floor(i / cols) - 0.5) * size,
            2,
            gold,
          ),
    );
    if (name.includes("video") || name.startsWith("SATA"))
      inside =
        rect(x - 48, y - 9, 96, 18, ink) +
        repeat(13, (j) => rect(x - 42 + j * 6, y - 2, 3, 8, gold));
    return (
      rect(x - 72, y - 37, 144, 74, ink, 6) +
      rect(x - 65, y - 29, 130, 58, steel) +
      inside
    );
  };
  let s =
    rect(23, 250, 574, 203, "#272d28", 10) +
    repeat(34, (i) => line(`M${38 + i * 16} 262v175`, "#3d443a", 2));
  for (const [x, y, name] of step.targets)
    s += port(name, x, y) + label(x, 411, name, 18);
  const x = done ? step.targets[step.correct][0] : 310,
    y = done ? 334 : 145;
  s += repeat(5, (i) =>
    line(
      `M${270 + i * 18} 0 Q${245 + 18 * i} 70 ${x - 24 + i * 12} ${y - 23}`,
      i === 2 ? orange : carbon,
      10,
    ),
  );
  return (
    s +
    rect(x - 64, y - 55, 128, 83, ink, 7) +
    rect(x - 55, y - 48, 110, 41, carbon, 4) +
    rect(x - 19, y - 55, 38, 20, steel) +
    label(x, y + 14, done ? "SEATED" : step.tool.toUpperCase(), 12)
  );
}
function boot(has, parts) {
  return (
    rect(261, 333, 98, 70, steel) +
    rect(201, 400, 218, 13, carbon) +
    rect(51, 76, 518, 288, carbon, 10) +
    rect(63, 89, 494, 255, "#141b20") +
    label(
      310,
      141,
      has("start") ? "PC LAB    /    UEFI SETUP" : "REAR USB PORTS",
      19,
    ) +
    ["RAM", "SSD", "FAN"]
      .map(
        (name, i) =>
          rect(143 + 126 * i, 177, 82, 49, steel) +
          label(184 + 126 * i, 208, has("start") ? name : "USB", 16, ink),
      )
      .join("") +
    label(
      310,
      279,
      has("start")
        ? `${parts[2].gb} GB    /    ${parts[4].tb} TB    /    RPM OK`
        : "KEYBOARD + MOUSE",
      16,
    )
  );
}
export function diagram(step, has, parts, spots, done) {
  const at = step.scene;
  let art = "";
  if (at === "device")
    art =
      rect(50, 91, 520, 274, ink, 8) +
      rect(61, 101, 498, 251, carbon) +
      label(310, 143, "DESK SETUP  /  ACCESSORY", 15) +
      rect(253, 167, 114, 68, steel) +
      label(310, 284, parts[step.index].name, 16) +
      label(310, 318, done ? "ATTACHED" : "READY", 15, orange);
  else if (at === "power") art = power(has, step);
  else if (at === "choice")
    art =
      rect(75, 62, 470, 183, ink, 11) +
      rect(90, 77, 440, 153, carbon) +
      label(310, 133, "PC LAB   /   KNOWLEDGE CHECK", 17) +
      label(310, 194, done ? "CORRECT" : "A    B    C", 38, orange);
  else if (step.id === "film" || step.id === "coating")
    art =
      rect(125, 61, 370, 370, carbon, 18) +
      rect(157, 93, 306, 306, "url(#al)", 8) +
      repeat(4, (i) =>
        screw(143 + 334 * (i % 2), 79 + 334 * Math.floor(i / 2)),
      ) +
      (!has("film")
        ? rect(163, 99, 294, 294, "#f8754877") +
          label(310, 171, "REMOVE BEFORE USE", 18, ink)
        : step.id === "coating"
          ? dot(310, 246, 99, "#91928f")
          : "");
  else if (at === "cpu") art = socket(has, parts);
  else if (at === "board" || at === "ram")
    art = `<g transform="translate(-70 -44) scale(1.45)">${board(has, parts, spots)}</g>`;
  else if (at === "rear")
    art =
      rect(111, 118, 398, 271, ink, 7) +
      rect(123, 132, 374, 241, "url(#mesh)") +
      rect(159, 189, 113, 100, carbon) +
      label(348, 262, parts[5].capacity + " W", 26);
  else if (at === "radiator")
    art =
      rect(100, 120, 420, 280, ink, 10) + fan(210, 259, 95) + fan(410, 259, 95);
  else if (at === "fan" || at === "heatsink")
    art = rect(157, 95, 306, 302, "url(#al)", 10) + fan(310, 246, 132);
  else if (at === "ports") art = ports(step, done);
  else if (at === "boot") art = boot(has, parts);
  else art = chassis(has, parts, spots);
  return `<svg class="diagram" aria-hidden="true" viewBox="0 0 620 520"><defs>
 <linearGradient id="al" x2="1" y2="1"><stop stop-color="#858986"/><stop offset=".4" stop-color="#ece9e1"/><stop offset=".75" stop-color="#adaca7"/><stop offset="1" stop-color="#d5d2c8"/></linearGradient>
 <linearGradient id="blade"><stop stop-color="#777975"/><stop offset="1" stop-color="#333632"/></linearGradient>
 <pattern id="pins" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#d7b577"/></pattern>
 <pattern id="mesh" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="4.5" fill="#454745"/></pattern>
 </defs>${art}</svg>`;
}
export function toolIcon(mode) {
  let s =
    mode === "driver"
      ? rect(11, 16, 35, 15, orange, 5) +
        rect(46, 21, 35, 5, steel) +
        rect(15, 20, 25, 2, ink)
      : mode === "paste"
        ? rect(5, 16, 5, 17, steel) +
          rect(8, 22, 20, 4, steel) +
          rect(26, 13, 39, 22, white) +
          rect(30, 15, 29, 18, orange) +
          rect(65, 21, 16, 6, steel)
        : mode === "plug"
          ? repeat(4, (i) =>
              rect(6, 14 + i * 6, 39, 4, i === 1 ? orange : white),
            ) +
            rect(42, 9, 33, 32, steel) +
            repeat(4, (i) => rect(66, 11 + i * 7, 11, 5, ink))
          : rect(25, 6, 38, 36, steel) +
            rect(30, 11, 28, 26, white) +
            rect(35, 15, 18, 18, orange);
  return `<svg width="74" height="42" viewBox="0 0 88 48" aria-hidden="true">${s}</svg>`;
}
