import { finish, blade, pcbMaterial, ventMaterial } from "./finish.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
const ink = 0x191a20,
  black = 0x090a0c,
  gray = 0x434651,
  silver = 0xbac1c6,
  gold = 0xe4b45d,
  white = 0xeeeae4,
  blue = 0x287ab4,
  red = 0xd43931,
  green = 0x6aa32c;
export function replica(i, p) {
  const root = new T.Group(),
    name = p.name,
    k = p.kind,
    v = p.variant || 0;
  const amd = /AMD|Radeon/.test(name),
    arc = name.includes("Arc"),
    fe = name.includes(" FE");
  const accent = amd
    ? red
    : arc
      ? blue
      : fe
        ? green
        : [0xec5a37, 0x3696c6, 0x966ad6, 0x28ad92][v % 4];
  const materials = new Map();
  function shape(geo, x, y, z, c) {
    if (!materials.has(c))
      materials.set(
        c,
        c.isMaterial
          ? c
          : new T.MeshStandardMaterial({
              color: c,
              metalness: c === silver || c === gold ? 0.74 : 0.18,
              roughness: 0.42,
            }),
      );
    const m = new T.Mesh(geo, materials.get(c));
    m.position.set(x, y, z);
    root.add(m);
    return m;
  }
  const box = (x, y, z, w, h, d, c = ink, r = 0) =>
    shape(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      x,
      y,
      z,
      c,
    );
  const disc = (x, y, z, r, d, c) =>
    shape(new T.CylinderGeometry(r, r, d, 40).rotateX(Math.PI / 2), x, y, z, c);
  const ring = (x, y, z, r, t, c) =>
    shape(new T.TorusGeometry(r, t, 8, 48), x, y, z, c);
  const wire = (points, c = ink, r = 0.035) =>
    shape(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((a) => new T.Vector3(...a))),
        32,
        r,
        8,
      ),
      0,
      0,
      0,
      c,
    );
  const oval = (x, y, z, w, h, d, c) => {
    const o = shape(new T.SphereGeometry(1, 28, 18), x, y, z, c);
    o.scale.set(w, h, d);
    return o;
  };
  function print(text, x, y, z, w, h, color = "#eee") {
    if (typeof document === "undefined") return;
    const el = document.createElement("canvas");
    el.width = 768;
    el.height = 100;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    ctx.font = "bold 82px Arial";
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.fillText(text, 384, 80, 744);
    const map = new T.CanvasTexture(el);
    map.colorSpace = T.SRGBColorSpace;
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map, transparent: true }),
    );
    m.position.set(x, y, z);
    if (z < 0) m.rotation.y = Math.PI;
    root.add(m);
  }
  function fan(x, y, z, r, c = gray, edge = black) {
    disc(x, y, z, r, 0.09, black);
    for (let j = 0; j < 9; j++)
      shape(blade(r, (j * Math.PI * 2) / 9), x, y, z + 0.078, c);
    ring(x, y, z + 0.065, r * 0.97, r * 0.035, edge);
    disc(x, y, z + 0.1, r * 0.25, 0.08, ink);
    disc(x, y, z + 0.15, r * 0.13, 0.035, c);
  }
  function contacts(w, y, z) {
    for (let j = 0; j < w; j++)
      if (j !== 8) box((j - w / 2) * 0.05, y, z, 0.036, 0.13, 0.02, gold);
  }
  function holes(w, h, z) {
    for (const x of [-w, w])
      for (const y of [-h, h]) {
        disc(x, y, z, 0.044, 0.02, silver);
        disc(x, y, z + 0.013, 0.018, 0.01, black);
      }
  }
  if (i === 0 || p.integrated) {
    const h = amd ? 1.7 : 1.98;
    box(0, 0, 0, 1.75, h, 0.09, 0x22634b, 0.04);
    box(0, 0, 0.102, 1.48, h - 0.28, 0.15, silver, 0.07);
    if (p.socket === "AM5")
      for (const j of [-1, 1])
        for (const t of [-0.44, 0.44]) {
          box(t, 0.72 * j, 0.18, 0.17, 0.17, 0.03, 0x244732);
          box(0.71 * j, t, 0.18, 0.17, 0.17, 0.03, 0x244732);
        }
    for (let a = 0; a < 20; a++)
      for (let b = 0; b < 20; b++)
        if (a < 6 || b < 6 || a > 13 || b > 13)
          box(
            (a - 9.5) * 0.078,
            (b - 9.5) * 0.078,
            -0.06,
            0.055,
            0.055,
            p.socket === "AM4" ? 0.18 : 0.025,
            gold,
          );
    for (const sign of [-1, 1])
      for (let i = 0; i < 5; i++)
        box(sign * 0.811, 0.22 - i * 0.11, 0.061, 0.049, 0.059, 0.031, gold);
    print(p.socket || "", 0, -0.42, 0.186, 0.46, 0.07, "#555");
    print(
      p.integrated ? "iGPU" : amd ? "RYZEN" : "intel CORE",
      0,
      0.08,
      0.184,
      1.3,
      0.21,
      "#27282a",
    );
    print(name.split(" ").at(-1), 0, -0.24, 0.185, 1, 0.11, "#333");
  } else if (i === 1) {
    const h = p.size === "ATX" ? 3.6 : 2.92,
      light = /ASRock|PLUS/.test(name) ? silver : gray;
    box(0, 0, 0, 2.87, h, 0.08, pcbMaterial());
    for (let j = 0; j < 12; j++) {
      disc(-0.82 + j * 0.103, 1.005, 0.11, 0.036, 0.105, silver);
      disc(-0.84, 0.16 + j * 0.069, 0.114, 0.031, 0.105, silver);
      box(1.275, 0.25 + j * 0.066, 0.108, 0.12, 0.058, 0.124, black);
      for (const x of [1.25, 1.3])
        box(x, 0.25 + j * 0.066, 0.172, 0.033, 0.031, 0.012, gray);
    }
    for (let j = 0; j < 13; j++)
      box(-1.14, 0.065 + j * 0.095, 0.273, 0.41, 0.045, 0.07, ink);
    for (let j = 0; j < 5; j++)
      box(0.83, -0.95 + j * 0.078, 0.255, 0.44, 0.032, 0.03, gray).rotation.z =
        0.23;
    disc(-0.64, -0.485, 0.105, 0.15, 0.088, black);
    disc(-0.64, -0.485, 0.16, 0.123, 0.055, silver);
    ring(-0.64, -0.485, 0.19, 0.095, 0.008, gray);
    print(p.socket, -0.3, 0.54, 0.3, 0.55, 0.103);
    for (let j = 0; j < 4; j++)
      box(0.48 + j * 0.195, 1.286, 0.19, 0.097, 0.109, 0.19, silver);
    for (let j = 0; j < 7; j++)
      box(-1.18 + j * 0.25, -h / 2 + 0.16, 0.115, 0.2, 0.12, 0.123, black);

    holes(1.32, h / 2 - 0.12, 0.055);
    box(-0.3, 0.53, 0.13, 0.85, 0.84, 0.17, silver);
    box(-0.3, 0.53, 0.24, 0.64, 0.65, 0.09, black);
    box(-1.14, 0.58, 0.24, 0.45, 1.53, 0.41, light, 0.04);
    for (let n = 0; n < 4; n++)
      box(0.48 + n * 0.195, 0.52, 0.16, 0.112, 1.57, 0.23, n % 2 ? gray : ink);
    for (let n = 0; n < 12; n++)
      box(-0.83 + n * 0.096, 1.18, 0.13, 0.073, 0.21, 0.15, light);
    for (let n = 0; n < p.slots; n++) {
      box(-0.48, -0.23 - n * 0.44, 0.15, 1.55, 0.19, 0.12, light);
      box(-0.48, -0.43 - n * 0.44, 0.135, 1.61, 0.105, 0.19, black);
    }
    box(0.82, -0.81, 0.11, 0.82, 0.84, 0.2, light);
    print(
      name.split(" ").slice(1, 3).join(" "),
      -0.48,
      -0.23,
      0.223,
      1.29,
      0.1,
    );
    print(name.split(" ")[0], 0.82, -0.8, 0.22, 0.72, 0.135);
  } else if (i === 2) {
    const rgb = name.includes("RGB");
    for (const y of [-0.42, 0.42]) {
      box(0, y, 0, 3, 0.72, 0.12, ink, 0.04);
      contacts(55, y - 0.36, 0.06);
      for (let a = 0; a < 14; a++)
        box(-1.34 + a * 0.203, y, 0.09, 0.075, 0.49, 0.057, gray).rotation.z =
          -0.37;
      box(0, y, 0.13, 1.86, 0.38, 0.04, black);
      box(0, y + 0.325, 0.025, 2.95, 0.095, 0.16, rgb ? 0x66ceff : gray, 0.023);
      print(name.split(" ").slice(0, 2).join(" "), 0, y, 0.16, 1.63, 0.18);
    }
  } else if (i === 3) {
    const w = p.length / 80,
      h = 1.53,
      d = p.length > 310 ? 0.76 : 0.53;
    box(0, 0, 0, w, h, d, fe ? silver : ink, 0.1);
    box(0, 0, d / 2, w - 0.12, h - 0.14, 0.04, black, 0.04);
    box(-w / 2 - 0.035, 0, 0, 0.065, h + 0.15, d + 0.05, silver);
    box(-0.36, -h / 2, -d / 2, 1.55, 0.22, 0.05, 0x232a21);
    contacts(28, -h / 2 - 0.065, -d / 2 + 0.042);
    for (let j = 0; j < 30; j++)
      box(
        -w * 0.46 + j * w * 0.032,
        0,
        d / 2 + 0.042,
        0.017,
        h - 0.2,
        0.04,
        gray,
      );
    if (fe) {
      for (const j of [-1, 1])
        box(0, 0, d / 2 + 0.09, 0.13, 2, 0.08, silver, 0.025).rotation.z =
          j * 0.74;
    }
    if (amd || arc) {
      for (const dir of [-1, 1])
        for (let j = 0; j < 3; j++)
          box(
            dir * (w / 2 - 0.18 - j * 0.086),
            -0.57,
            d / 2 + 0.09,
            0.037,
            0.34,
            0.03,
            arc ? blue : red,
          ).rotation.z = dir * 0.53;
    }
    const count = w > 3.94 ? 3 : 2;
    const r = Math.min(0.67, (w - 0.15) / (2 * count));
    for (let a = 0; a < count; a++)
      fan(
        (a - (count - 1) / 2) * (w / count),
        0,
        d / 2 + 0.1,
        r,
        gray,
        arc ? blue : ink,
      );
    box(
      0,
      h / 2 - 0.04,
      d / 2 + 0.04,
      w * 0.91,
      0.05,
      0.06,
      fe ? silver : amd ? red : arc ? blue : gray,
    );
    print(
      amd ? "RADEON" : arc ? "intel ARC" : "GEFORCE RTX",
      0,
      -0.18,
      -d / 2 - 0.015,
      2,
      0.24,
    );
  } else if (i === 4 || k === "nvme") {
    box(0, 0, 0, 3, 0.82, 0.085, 0x1e262c);
    for (let j = 0; j < 22; j++)
      if (j !== 5) box(-1.48, -0.337 + j * 0.032, 0, 0.19, 0.022, 0.081, gold);
    for (let a = 0; a < 4; a++)
      box(-1.05 + 0.65 * a, 0, 0.095, 0.58, 0.68, 0.124, black);
    ring(1.4, 0, 0.06, 0.08, 0.017, gold);
    box(-0.1, 0, 0.175, 2.52, 0.57, 0.02, ink);
    print(name, -0.14, 0.045, 0.19, 2.32, 0.18);
    box(-0.1, -0.17, 0.19, 2.3, 0.04, 0.015, /Samsung/.test(name) ? red : blue);
  } else if (i === 5) {
    box(0, 0, 0, 2.4, 2.2, 1.38, ink, 0.07);
    box(0, 0, -0.7, 2.19, 1.95, 0.04, ventMaterial());
    for (let j = 0; j < 4; j++)
      box(0, 0.08, 0.83, 0.033, 1.92, 0.04, gray).rotation.z =
        (j * Math.PI) / 4;

    fan(0, 0.08, 0.71, 0.94);
    for (let j = 0; j < 10; j++)
      ring(0, 0.08, 0.89, 0.1 + j * 0.091, 0.012, gray);
    holes(1.06, 0.95, 0.697);
    print(name, 0, -0.987, 0.71, 2.04, 0.13);
  } else if (i === 6) {
    const h = p.size === "ATX" ? 3.94 : 3.24;
    box(0, 0, 0, 1.93, h, 3.41, ink, 0.06);
    box(-0.97, 0, 0, 0.028, h - 0.27, 3.03, 0x343b42);
    box(0, h / 2, 0, 1.6, 0.042, 2.38, ventMaterial());
    for (const y of [-1, 1])
      for (const z of [-1, 1])
        disc(
          -1,
          y * (h / 2 - 0.21),
          z * 1.42,
          0.051,
          0.046,
          silver,
        ).rotation.y = Math.PI / 2;
    for (let j = 0; j < 3; j++)
      box(-0.53 + 0.24 * j, h / 2, 1.44, 0.145, 0.043, 0.072, black);
    disc(0.63, h / 2, 1.44, 0.098, 0.04, gray).rotation.x = Math.PI / 2;

    if (name.includes("North")) {
      for (let a = 0; a < 12; a++)
        box(-0.826 + a * 0.15, 0, 1.74, 0.086, h - 0.14, 0.11, 0xb67a46, 0.01);
    } else {
      for (let j = -1; j <= 1; j++)
        fan(
          0,
          j * h * 0.302,
          1.72,
          h * 0.144,
          gray,
          name.includes("Pop") ? 0x8cccf7 : ink,
        );
      for (let j = 0; j < 36; j++)
        box(
          -0.889 + j * 0.051,
          0,
          1.915,
          0.012,
          h - 0.05,
          0.02,
          gray,
        ).rotation.z = name.includes("Meshify") ? 0.08 : 0;
    }
    for (let j of [-1, 1]) box(j * 0.72, -h / 2, 0, 0.27, 0.18, 2.9, black);
  } else if (i === 7 && p.rad) {
    box(-0.55, 0.32, 0, 2.68, 1.31, 0.36, ink, 0.07);
    for (let j of [-1, 1]) fan(-0.55 + j * 0.645, 0.32, 0.22, 0.606);
    for (const a of [0, 0.16])
      wire(
        [
          [0.77, 0.62 + a, 0],
          [1.9, 0.47 + a, 0],
          [1.8, -0.91 + a, 0.12],
          [1.13, -0.86 + a, 0.16],
        ],
        black,
        0.058,
      );
    disc(0.85, -0.77, 0.16, 0.45, 0.42, ink);
    ring(0.85, -0.77, 0.38, 0.4, 0.03, blue);
    print(name.split(" ")[0], 0.85, -0.77, 0.39, 0.7, 0.135);
  } else if (i === 7) {
    const twin = /D15|Peerless/.test(name),
      brown = /D15|U9/.test(name);
    for (let a = 0; a < 36; a++)
      box(0, -0.9 + a * 0.053, 0, 2, 0.027, twin ? 1.97 : 0.94, silver);
    for (let a = 0; a < 6; a++)
      disc(-0.8 + a * 0.32, -1, 0, 0.072, twin ? 2 : 1, 0xcca477);
    box(0, -1.14, 0, 1, 0.2, 0.76, silver);
    box(
      0,
      0,
      twin ? 1.08 : 0.54,
      1.86,
      1.86,
      0.26,
      brown ? 0xdbb99a : gray,
      0.09,
    );
    fan(0, 0, twin ? 1.24 : 0.7, 0.88, brown ? 0x85452e : ink);
  } else if (k === "fans") {
    const count = v > 1 ? 3 : 1;
    for (let a = 0; a < count; a++) {
      const x = a * 1.93;
      box(x, 0, 0, 1.91, 1.91, 0.35, v === 1 ? 0xdec19f : ink, 0.09);
      fan(x, 0, 0.2, 0.88, v === 1 ? 0x713529 : gray, v > 1 ? 0x71d5ec : black);
    }
  } else if (
    k === "hdd" ||
    k === "sata" ||
    k === "portable" ||
    k === "optical"
  ) {
    const h = k === "optical" ? 2.36 : 1.68;
    box(
      0,
      0,
      0,
      2.48,
      h,
      k === "hdd" ? 0.49 : 0.26,
      k === "hdd" ? silver : ink,
      0.09,
    );
    const z = k === "hdd" ? 0.26 : 0.14;
    if (k === "hdd") {
      disc(-0.36, 0, z, 0.74, 0.035, white);
      holes(1.1, 0.68, z);
    }
    if (k === "portable" && v) ring(1, 0.57, z, 0.14, 0.035, red);
    if (k === "portable" && !v)
      for (let j = 0; j < 14; j++)
        box(-1.07 + j * 0.16, 0, z, 0.06, h - 0.1, 0.05, gray);
    box(0, 0, z + 0.05, 1.8, 0.68, 0.04, k === "hdd" ? white : black);
    print(
      name.split(" ")[0],
      0,
      0.06,
      z + 0.08,
      1.49,
      0.26,
      k === "hdd" ? "#333" : "#fff",
    );
    box(0, -0.17, z + 0.078, 1.57, 0.048, 0.015, accent);
  } else if (k === "screen") {
    const w = v === 3 ? 4.45 : 3.48;
    box(0, 0.36, 0, w, 2, 0.15, ink, 0.055);
    box(0, 0.36, 0.082, w - 0.1, 1.88, 0.025, 0x102338);
    for (let j = 0; j < 20; j++)
      box(
        0,
        0.07 + Math.sin(j * 0.2) * 0.44,
        0.11 + j * 0.001,
        w * 0.63,
        0.013,
        0.005,
        accent,
      ).rotation.z = 0.18 - j * 0.013;
    print(name.split(" ")[0], 0, -0.619, 0.095, 0.47, 0.044);
    box(0, -0.79, -0.15, 0.19, 1.24, 0.23, v === 2 ? silver : ink);
    for (let j of [-1, 1])
      box(
        j * 0.43,
        -1.35,
        0,
        0.92,
        0.085,
        0.18,
        v === 2 ? silver : ink,
      ).rotation.y = -j * 0.48;
  } else if (k === "keys") {
    const cols = [15, 18, 14, 22][v],
      rows = v === 2 ? 5 : 6;
    box(0, 0, 0, cols * 0.2 + 0.13, rows * 0.2 + 0.13, 0.15, ink, 0.065);
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        if (!y && x >= 4 && x <= 9) continue;
        box(
          (x - (cols - 1) / 2) * 0.2,
          (y - (rows - 1) / 2) * 0.2,
          0.14,
          0.18,
          0.18,
          0.16,
          x === 0 && y === rows - 1 ? accent : y % 2 ? gray : 0x35363c,
          0.025,
        );
      }
    box(
      (6.5 - (cols - 1) / 2) * 0.2,
      -(rows - 1) * 0.1,
      0.14,
      1.18,
      0.18,
      0.16,
      gray,
      0.02,
    );
  } else if (k === "mouse") {
    oval(0, 0, 0, 0.72, 1.22, 0.58, ink);
    for (let j of [-1, 1])
      oval(j * 0.31, 0.53, 0.27, 0.323, 0.64, 0.23, v === 2 ? white : gray);
    oval(0, 0.54, 0.49, 0.095, 0.24, 0.105, black);
    if (v === 1) {
      wire([
        [0, 1, 0],
        [0, 1.64, 0],
        [0.5, 1.94, 0],
      ]);
      box(-0.66, 0.11, 0.14, 0.18, 0.65, 0.27, ink, 0.07);
    }
    print(v === 2 ? "R" : "G", 0, -0.55, 0.55, 0.36, 0.28);
  } else if (k === "headset") {
    wire(
      [
        [-1, 0.03, 0],
        [-0.93, 0.96, 0],
        [0, 1.53, 0],
        [0.93, 0.96, 0],
        [1, 0.03, 0],
      ],
      v === 1 ? 0x564ba5 : ink,
      0.112,
    );
    for (let j of [-1, 1]) {
      oval(j * 0.99, -0.16, 0, 0.43, 0.68, 0.5, gray);
      oval(j * 0.73, -0.16, 0, 0.28, 0.66, 0.48, black);
      ring(j * 0.99, -0.16, 0.46, 0.24, 0.037, accent);
    }
    wire(
      [
        [-1, -0.37, 0.32],
        [-0.81, -0.84, 0.77],
        [-0.18, -0.98, 1],
      ],
      ink,
      0.05,
    );
  } else if (k === "speakers") {
    for (let j of [-1, 1]) {
      if (v) box(j, 0, 0, 1.44, 2.23, 1.28, 0x774732, 0.05);
      else oval(j, 0, 0, 0.88, 0.87, 0.81, ink);
      disc(j, v ? -0.32 : 0, 0.77, 0.56, 0.15, black);
      disc(j, v ? -0.32 : 0, 0.86, 0.36, 0.04, v ? gray : gold);
      if (v) disc(j, 0.66, 0.69, 0.21, 0.11, black);
    }
  } else if (k === "mic") {
    box(0, -1.21, 0, 1.35, 0.13, 1.13, black, 0.07);
    wire(
      [
        [-0.63, 0.3, 0],
        [-0.59, -0.87, 0],
        [0, -1.12, 0],
        [0.59, -0.87, 0],
        [0.63, 0.3, 0],
      ],
      gray,
      0.062,
    );
    box(0, 0.28, 0, 0.9, 1.84, 0.85, v === 2 ? silver : ink, 0.35);
    for (let j = 0; j < 14; j++)
      ring(
        0,
        0.32 + j * 0.047,
        0,
        0.45,
        0.018,
        v === 0 ? red : gray,
      ).rotation.x = Math.PI / 2;
    disc(0, -0.23, 0.43, 0.139, 0.065, gray);
  } else if (k === "camera") {
    box(0, -0.58, 0, 1.48, 0.25, 0.82, ink, 0.06);
    box(0, 0, 0, v === 0 ? 2.41 : 1.22, 1, 0.73, ink, 0.24);
    for (let j = 0; j < 3; j++)
      disc(
        0,
        0,
        0.39 + j * 0.07,
        0.47 - j * 0.13,
        0.12,
        [gray, black, 0x17375a][j],
      );
    if (v === 2) ring(0, 0, 0.41, 0.58, 0.072, white);
  } else if (k === "pad") {
    for (let j of [-1, 1])
      oval(j * 1, -0.15, 0, 0.53, 0.97, 0.41, v ? white : ink).rotation.z =
        j * 0.26;
    box(0, 0.26, 0, 2.32, 1, 0.69, v ? white : ink, 0.29);
    for (let j of [-1, 1])
      disc(
        j === -1 && !v ? -0.96 : j * 0.47,
        j === -1 && !v ? 0.36 : -0.14,
        0.43,
        0.217,
        0.17,
        black,
      );
    for (let a = 0; a < 4; a++)
      disc(
        1 + 0.22 * Math.cos(a * 1.57),
        0.35 + 0.22 * Math.sin(a * 1.57),
        0.43,
        0.092,
        0.09,
        [red, green, blue, gold][a],
      );
  } else if (k === "paste") {
    box(0, 0, 0, 1.79, 0.42, 0.42, white, 0.18);
    box(0, 0, 0.18, 1.35, 0.39, 0.12, accent, 0.04);
    box(-1.27, 0, 0, 0.96, 0.16, 0.16, black);
    box(-1.7, 0, 0, 0.09, 0.56, 0.44, ink);
    box(1.05, 0, 0, 0.48, 0.17, 0.17, ink);
    print(name.split(" ")[1], 0, 0, 0.25, 1.13, 0.21);
  } else if (k === "strip") {
    for (let n = 0; n < 3; n++) {
      ring(0, 0, n * 0.14, 0.92, 0.05, ink);
      for (let a = 0; a < 18; a++)
        disc(
          0.92 * Math.cos(a * 0.349),
          0.92 * Math.sin(a * 0.349),
          n * 0.14 + 0.05,
          0.05,
          0.05,
          [red, blue, green][a % 3],
        );
    }
  } else if (k === "mat") {
    box(0, 0, 0, v ? 4 : 2.1, 1.83, 0.04, ink, 0.018);
    disc(v ? 1.8 : 0.86, -0.73, 0.03, 0.083, 0.02, green);
  } else if (k === "ups") {
    box(0, 0, 0, 1.3, 2.36, 2.76, ink, 0.1);
    disc(0, 0.48, 1.39, 0.17, 0.025, green);
    print("APC", 0, -0.21, 1.39, 0.65, 0.23);
    print(p.detail.split(" · ")[0], 0, 0.14, 1.39, 0.67, 0.1);
    for (let a = 0; a < 9; a++)
      box(0, -0.42 - a * 0.074, 1.39, 1, 0.031, 0.02, black);
  } else if (k === "support") {
    box(0, 0, 0, v ? 2.8 : 0.15, v ? 0.29 : 1.8, 0.21, ink);
    box(0.25, v ? 0 : 0.63, 0.05, 0.61, 0.17, 0.4, gray);
    box(0, v ? -0.14 : -0.91, 0, v ? 2.8 : 0.65, 0.06, 0.5, v ? blue : black);
  } else if (k === "hub" || (k === "capture" && v === 2)) {
    box(0, 0, 0, 2.26, 1.26, 0.44, ink, 0.12);
    for (let j = 0; j < 5; j++)
      for (let n of [-1, 1])
        box(j * 0.39 - 0.78, n * 0.54, 0.21, 0.23, 0.15, 0.13, black);
    print(name.split(" ")[0], 0, 0, 0.23, 1.36, 0.24);
  } else {
    box(0, 0, 0, 2.24, 1.15, 0.065, 0x1e2625);
    contacts(20, -0.57, 0.015);
    box(-1.13, 0, 0, 0.085, 1.63, 0.5, silver);
    box(
      0.05,
      0,
      0.15,
      1.81,
      0.91,
      0.23,
      k === "audio" && !v ? red : ink,
      0.045,
    );
    for (let j = 0; j < 10; j++)
      box(0.11 + j * 0.087, 0, 0.28, 0.035, 0.81, 0.07, gray);
    for (
      let j = 0;
      j < (k === "nic" ? 1 : k === "audio" ? 5 : k === "usb" ? 4 : 2);
      j++
    )
      box(
        -1.22,
        0.43 - j * 0.216,
        0,
        0.25,
        0.16,
        0.29,
        k === "wifi" ? gold : gray,
      );
    if (k === "wifi")
      for (const j of [-1, 1])
        box(
          -1.57 + j * 0.23,
          0.61,
          0,
          0.095,
          1.81,
          0.14,
          black,
          0.04,
        ).rotation.z = -j * 0.2;
    print(name.split(" ")[0], -0.43, 0, 0.28, 0.76, 0.14);
  }
  return root;
}

export function disposeModel(root) {
  const resources = new Set();
  root.traverse((o) => {
    if (o.isMesh) {
      resources.add(o.geometry);
      resources.add(o.material);
      if (o.material.map) resources.add(o.material.map);
    }
  });
  resources.forEach((r) => r.dispose());
}
let renderer;
export function preview(host, i, p) {
  renderer ??= new T.WebGLRenderer({ alpha: true, antialias: true });
  const canvas = renderer.domElement;
  host.append(canvas);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-2, 2, 1, -1, 0.01, 100);
  finish(scene, renderer);
  scene.add(new T.HemisphereLight(0xffffff, 0xd5cbb6, 2.1));
  const light = new T.DirectionalLight(0xffffff, 2.7);
  light.position.set(4, 5, 7);
  scene.add(light);
  const obj = replica(i, p),
    bounds = new T.Box3().setFromObject(obj);
  obj.position.sub(bounds.getCenter(new T.Vector3()));
  scene.add(obj);
  const radius = bounds.getSize(new T.Vector3()).length() * 0.55;
  let yaw = i === 6 ? -0.74 : 0.34,
    pitch = 0.24,
    drag;
  function draw() {
    const aspect = canvas.clientWidth / canvas.clientHeight;
    camera.top = -(camera.bottom = -radius / Math.min(1, aspect));
    camera.right = -(camera.left = -camera.top * aspect);
    camera.position.set(
      12 * Math.sin(yaw) * Math.cos(pitch),
      12 * Math.sin(pitch),
      12 * Math.cos(yaw) * Math.cos(pitch),
    );
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  const resize = () => {
    if (canvas.clientHeight) {
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      draw();
    }
  };
  const obs = new ResizeObserver(resize);
  obs.observe(canvas);
  resize();
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, yaw, pitch];
  };
  canvas.onpointermove = (e) => {
    if (drag) {
      yaw = drag[2] - (e.clientX - drag[0]) * 0.013;
      pitch = T.MathUtils.clamp(
        drag[3] + (e.clientY - drag[1]) * 0.015,
        -1.5,
        1.5,
      );
      draw();
    }
  };
  canvas.onpointerup = canvas.onpointercancel = () => (drag = null);
  return () => {
    obs.disconnect();
    canvas.onpointermove = canvas.onpointerdown = null;
    disposeModel(obj);
    renderer.renderLists.dispose();
  };
}
