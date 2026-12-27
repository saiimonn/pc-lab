import { powerSupply, profile, rocker } from "./psu.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { placement } from "./motion.js";
import {
  socketMaterial,
  finish,
  blade,
  pcbMaterial,
  ventMaterial,
  decal,
} from "./finish.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { SVGRenderer } from "three/addons/renderers/SVGRenderer.js";
import { replica, disposeModel } from "./replica.js";
import { mountingPoints } from "./procedure.js";

const ink = 0x212225,
  dark = 0x111215,
  grey = 0x474b51,
  silver = 0xb3b6b5,
  orange = 0xff6023,
  brass = 0xeeb855;
const vec = (x, y, z) => new T.Vector3(x, y, z);
function tools(parent) {
  const mats = new Map();
  function mesh(geo, x, y, z, c) {
    if (!mats.has(c))
      mats.set(
        c,
        c.isMaterial
          ? c
          : new T.MeshStandardMaterial({
              color: c,
              metalness: c === silver || c === brass ? 0.77 : 0.18,
              roughness: c === silver ? 0.31 : 0.5,
            }),
      );
    const o = new T.Mesh(geo, mats.get(c));
    parent.add(o);
    o.position.set(x, y, z);
    return o;
  }
  const box = (x, y, z, w, h, d, c = ink, r = 0) =>
    mesh(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      x,
      y,
      z,
      c,
    );
  const disc = (x, y, z, r, h, c, n = 24) =>
    mesh(new T.CylinderGeometry(r, r, h, n).rotateX(Math.PI / 2), x, y, z, c);
  const torus = (x, y, z, r, t, c) =>
    mesh(new T.TorusGeometry(r, t, 6, 36), x, y, z, c);
  const tube = (points, r, c, segments = 18) =>
    mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((a) => vec(...a))),
        segments,
        r,
        7,
      ),
      0,
      0,
      0,
      c,
    );
  function screw(x, y, z, r = 8) {
    disc(x, y, z - 2, r * 1.23, 3, dark);
    torus(x, y, z, r, 0.09 * r, grey);
    disc(x, y, z, r, 4, silver);
    for (const a of [0, Math.PI / 2])
      box(x, y, z + 2.3, r * 1.5, r * 0.29, 1, dark).rotation.z = a;
  }
  function fan(x, y, z, r) {
    box(x, y, z, 2 * r, 2 * r, r * 0.32, ink, r * 0.08);
    disc(x, y, z + r * 0.16, r * 0.92, 3, dark);
    const rotor = new T.Group();
    rotor.name = "rotor";
    rotor.position.set(x, y, z + r * 0.255);
    parent.add(rotor);
    for (let j = 0; j < 9; j++) {
      const a = (j * 2 * Math.PI) / 9;
      rotor.add(mesh(blade(r, a), 0, 0, 0, grey));
    }
    for (const j of [-1, 1])
      for (const k of [-1, 1]) {
        disc(
          x + j * r * 0.85,
          y + k * r * 0.85,
          z + r * 0.16,
          r * 0.084,
          4,
          grey,
        );
        disc(
          x + j * r * 0.85,
          y + k * r * 0.85,
          z + r * 0.16 + 2,
          r * 0.051,
          3,
          dark,
        );
      }
    torus(x, y, z + r * 0.28, r * 0.23, r * 0.014, silver);
    disc(x, y, z + r * 0.27, r * 0.245, r * 0.14, ink);
    const rim = torus(x, y, z + r * 0.26, r * 0.91, r * 0.025, orange);
    rim.name = "rim";
  }
  function part(i, p, x, y, z, w, h, d) {
    const item = replica(i, p);
    const b = new T.Box3().setFromObject(item),
      size = b.getSize(vec()),
      mid = b.getCenter(vec());
    item.scale.set(w / size.x, h / size.y, d / size.z);
    item.position.copy(vec(x, y, z).sub(mid.multiply(item.scale)));
    parent.add(item);
    return item;
  }
  return { box, disc, torus, tube, screw, fan, part };
}
function panel(g) {
  const { box } = tools(g);
  const glass = box(0, 0, 0, 459, 432, 8, 0x4a666b, 4);
  glass.material.transparent = true;
  glass.material.opacity = 0.23;
  glass.material.metalness = 0.64;
  glass.material.roughness = 0.13;
  glass.material.depthWrite = false;
  for (const j of [-1, 1]) {
    box(j * 227, 0, 0, 15, 442, 12, ink, 3);
    box(0, j * 216, 0, 456, 13, 12, ink, 3);
  }
}
// Keyed slots for edge connectors. Pin headers use individual wells instead.
function edgePort(g, name, x, y, plug) {
  const video = name.endsWith("video"),
    usb = ["Mouse", "Keyboard", "USB port"].includes(name),
    sata = name.startsWith("SATA");
  if (!video && !usb && !sata) return false;
  const { box } = tools(g);
  const width = usb ? 88 : name === "SATA power" ? 182 : 124;
  const z = plug ? 0 : 15;
  box(x, y, z, width + 18, 60, plug ? 54 : 34, ink, 6);
  box(x, y, z + 23, width, 39, 26, silver, 3);
  box(x, y, z + 36, width - 8, 32, 3, dark);
  box(x, y - 4, z + 38, width - 20, 11, 4, usb ? 0x3076b4 : grey);
  const n = usb ? 4 : video ? 14 : name === "SATA" ? 7 : 15;
  for (let i = 0; i < n; i++)
    box(
      x + ((i - (n - 1) / 2) * (width - 30)) / n,
      y + 3,
      z + 40,
      4,
      7,
      3,
      brass,
    );
  if (sata) box(x - width / 2 + 12, y + 5, z + 39, 6, 17, 5, grey);
  return true;
}
function threadedScrew(rig, socket, opening) {
  const fastener = new T.Group();
  const { screw, disc, tube } = tools(fastener);
  screw(0, 0, 0, 10);
  disc(0, 0, -16, 4, 29, grey);
  const thread = Array.from({ length: 65 }, (_, i) => [
    4.45 * Math.cos(i * 0.62),
    4.45 * Math.sin(i * 0.62),
    -30 + i * 0.42,
  ]);
  tube(thread, 1.25, silver, 96);
  fastener.position.copy(socket);
  fastener.position.z += 4;
  fastener.visible = opening;
  rig.add(fastener);
  return fastener;
}
function pasteDrop(rig, p) {
  const r = p.x === 0 ? 24 : 12;
  const bead = new T.Mesh(
    new T.SphereGeometry(1, 28, 16).scale(r, r, r * 0.44),
    new T.MeshStandardMaterial({
      color: 0xb6b4bc,
      roughness: 0.36,
      metalness: 0.29,
    }),
  );
  bead.position.copy(p);
  rig.add(bead);
  return bead;
}
// The dock and the installed bay share the same orientation and scale.
function baySupply(p) {
  const item = powerSupply(p);
  item.rotation.y = -Math.PI / 2;
  item.scale.set(0.305, 0.34, 182 / (profile(p).depth + 62));
  return item;
}
function populate(rig, s, parts, has, hits) {
  const { box, disc, screw, fan, tube, part, torus } = tools(rig);
  const id = s.id,
    scene = s.scene,
    board = parts[1],
    holes = mountingPoints(board);
  // Use a common millimetre-like coordinate plane for the parts and their sockets.
  const at = (x, y, z) => vec(x - 310, 250 - y, z);
  let depth = 24;

  function pcb() {
    const tall = board.size === "ATX";
    box(-48, tall ? 30 : 52, 5, 285, tall ? 302 : 264, 10, pcbMaterial(), 4);
    decal(rig, board.name, -67, tall ? -88 : -62, 11, 135, 11);
    decal(rig, board.socket, -70, 85, 25, 56, 11);
    for (let j = 0; j < 10; j++) {
      const x = -123 + j * 11;
      for (const [a, b] of [
        [x, 127],
        [-138, 28 + j * 10.2],
      ]) {
        disc(a, b, 17, 4.7, 13, ink);
        disc(a, b, 23, 4.2, 3, silver);
      }
      box(-145 + j * 20, tall ? -103 : -73, 13, 15, 8, 6, dark);
    }
    for (let j = 0; j < 12; j++) {
      box(81, 49 + j * 7, 21, 16, 6.9, 22, dark);
      for (let k of [-1, 1]) box(81 + k * 3.75, 49 + j * 7, 32, 5, 5, 2, grey);
    }
    disc(-158, -50, 18, 17, 13, dark);
    disc(-158, -50, 25, 14, 4, silver);
    torus(-158, -50, 27, 11, 1, grey);
    decal(rig, "+", -158, -50, 28, 10, 12, "#292929");
    for (const [j, label] of ["A1", "A2", "B1", "B2"].entries())
      decal(rig, label, 1 + j * 19, 165, 11, 15, 10);
    for (let j = 0; j < 5; j++)
      box(56, -57 + j * 6, 31, 44, 2.5, 4, silver).rotation.z = 0.13;
    box(-173, 100, 28, 30, 113, 36, silver, 3);
    for (let i = 0; i < 12; i++) box(-173, 54 + 8 * i, 48, 32, 4, 9, grey);
    for (let i = 0; i < 10; i++)
      box(-124 + i * 12, 144, 18, 9, 18, 14, silver, 1);
    box(-70, 85, 15, 83, 81, 12, silver);
    box(-70, 85, 22, 72, 71, 5, ink);
    if (has("cpu")) part(0, parts[0], -70, 85, 28, 66, 65, 10);
    for (let i = 0; i < 4; i++) {
      const x = 1 + i * 19;
      box(x, 85, 17, 13, 126, 15, dark);
      box(x, 85, 25, 3, 115, 2, grey);
      const slot = i === 1 ? "ramA2" : i === 3 ? "ramB2" : "";
      const latch = box(
        x,
        147 + (has("clips") && slot && !has(slot) ? 7 : 0),
        24,
        11,
        8,
        12,
        silver,
      );
      latch.name = slot;
      if (slot && has(slot)) {
        box(x, 85, 38, 9, 115, 34, grey, 2);
        box(x, 85, 56, 6, 112, 4, orange, 1);
      }
    }
    if (has("bracket"))
      for (const x of [-128, -15]) {
        box(x, 85, 25, 12, 94, 11, silver, 2);
        screw(x, 123, 32, 4);
        screw(x, 47, 32, 4);
      }
    for (const [j, y] of [
      [4, 11],
      [8, -45],
    ]) {
      box(-64, y, 13, 149, 21, 6, ink);
      box(1, y, 20, 9, 24, 10, brass);
      if (has("ssd" + j))
        part(j, parts[j], -64, y, 22, 141, 24, 8).rotation.z = Math.PI;
      if (has("retain" + j)) screw(-134, y, 27, 4);
    }
    box(-58, -16, 18, 222, 13, 14, silver);
    box(-58, -16, 26, 212, 4, 3, ink);
    box(56, -46, 20, 55, 33, 19, grey);
    for (const [x, y] of holes) {
      disc(x - 310, 250 - y, 12, 7, 4, brass);
      if (has("screws")) screw(x - 310, 250 - y, 16, 6);
    }
    if (has("sink")) {
      if (parts[7].rad) {
        disc(-70, 85, 50, 43, 44, ink);
        torus(-70, 85, 73, 36, 3, orange);
        for (let j = 0; j < 2; j++)
          tube(
            [
              [-40, 85 + j * 12, 55],
              [68, 119 + j * 12, 86],
              [21, 194, 40 + j * 12],
            ],
            5,
            dark,
          );
      } else part(7, parts[7], -70, 85, 68, 108, 109, 74);
    }
    if (has("gpu"))
      part(3, parts[3], -42, -35, 64, Math.min(320, parts[3].length), 66, 74);
    if (has("gpuLock")) for (const y of [-6, -49]) screw(-211, y, 76, 7);
    for (let i = 16; i <= 20; i++)
      if (has("card" + i))
        part(i, parts[i], -75, -66 - (i - 16) * 11, 52, 192, 18, 58);
  }
  if (scene === "case") {
    box(0, 0, -30, 484, 475, 21, grey, 7);
    box(-44, 38, -14, 318, 328, 10, 0x303339, 4);
    for (const j of [-1, 1]) {
      box(j * 175, -241, 32, 74, 13, 111, dark, 4);
      box(j * 175, -246, 32, 65, 6, 105, grey, 2);
      box(j * 237, 0, 29, 17, 406, 106, ventMaterial(), 3);
      box(111, j * 116, -13, 39, 132, 9, grey, 4);
      for (const k of [-1, 1]) screw(j * 229, k * 227, 97, 5);
    }
    for (let j = 0; j < 3; j++) {
      const y = -110 + j * 111;
      box(181, y, -12, 85, 95, 10, ventMaterial(), 3);
      box(-32, y + 36, -7, 163, 6, 5, grey, 2);
      box(118, y, -3, 22, 69, 5, dark, 2);
      for (let k = 0; k < 7; k++) box(118, y - 30 + k * 10, 12, 29, 3, 5, grey);
    }
    for (const [x, y] of holes)
      if (!has("posts")) {
        disc(x - 310, 250 - y, -8, 8, 4, grey);
        disc(x - 310, 250 - y, -5, 4, 3, dark);
      }
    if (!has("mount")) {
      box(-67, 75, -7, 126, 90, 7, dark, 5);
      box(-67, 75, -4, 108, 75, 5, ventMaterial(), 3);
      decal(
        rig,
        board.size + "   /   MB TRAY",
        -43,
        -44,
        -6,
        118,
        14,
        "#b2b4b8",
      );
    }
    box(54, -173, -9, 323, 74, 16, ventMaterial(), 3);
    for (let j = 0; j < 6; j++)
      box(-172 + j * 49, 209, -9, 34, 11, 18, dark, 4);
    for (let j = 0; j < 2; j++) box(124 + j * 29, 226, 98, 18, 6, 6, dark, 1);
    disc(198, 222, 99, 9, 4, dark);
    torus(198, 222, 101, 7, 1.4, has("start") ? orange : silver);

    for (const j of [-1, 1]) {
      box(236 * j, 0, 27, 16, 466, 136, ink, 4);
      box(0, j * 231, 27, 480, 15, 136, ink, 4);
      box(119, j * 117, 0, 31, 100, 17, dark, 7);
    }
    for (let j = 0; j < 24; j++) box(-198 + j * 16, 230, 96, 9, 6, 2, grey);
    for (let j = 0; j < 7; j++)
      if (!has("slots") || j > 1) box(-211, 5 - j * 16, 17, 24, 10, 50, grey);
    for (const y of [-121, 115]) fan(180, y, 10, 49);
    if (has("fanFit0")) fan(180, 0, 10, 49);
    if (has("fanFit1")) fan(-164, 152, 57, 42);
    if (has("fanFit2")) fan(75, 158, 57, 42);
    if (has("shield")) box(-207, 100, 27, 14, 122, 57, silver, 2);
    if (has("posts"))
      for (const [x, y] of holes) disc(x - 310, 250 - y, -3, 8, 16, brass, 6);
    if (has("psu")) {
      const supply = baySupply(parts[5]);
      supply.position.set(-127, -177, 32);
      rig.add(supply);
    }
    if (has("route"))
      for (let j = 0; j < 5; j++)
        tube(
          [
            [-40, -175 + j * 6, 21],
            [114, -159 + j * 6, 32],
            [119, 146, 26 + j * 6],
            [95, 200, 36 + j * 6],
            [-147, 199, 39 + j * 6],
          ],
          3,
          j % 2 ? grey : ink,
        );
    if (has("mount")) pcb();
    if (has("cpuFan"))
      tube(
        [
          [-51, 106, 74],
          [-24, 159, 66],
          [-26, 161, 19],
        ],
        3,
        ink,
      );
    if (has("atx"))
      for (let j = 0; j < 6; j++)
        tube(
          [
            [116, 30 + j * 5, 12],
            [102, 32 + j * 5, 73],
            [80, 49 + j * 5, 28],
          ],
          3,
          j === 0 ? orange : ink,
        );
    if (has("gpuWire0"))
      tube(
        [
          [28, -40, 99],
          [58, -96, 103],
          [111, -113, 5],
        ],
        7,
        ink,
      );
    if (has("light")) box(219, 0, 79, 6, 363, 6, orange);
    if (has("rad")) {
      const front = parts[6].name.includes("Q300L");
      box(
        front ? 181 : -39,
        front ? 4 : 201,
        43,
        front ? 84 : 199,
        front ? 192 : 31,
        46,
        ink,
      );
    }
    if (has("hub")) part(12, parts[12], 112, -43, 56, 56, 36, 18);
    if (has("brace")) box(66, -84, 54, 12, 53, 12, silver);
    for (let j = 9; j <= 10; j++)
      if (has("drive" + j))
        part(j, parts[j], j === 9 ? 121 : 55, -175, 25, 58, 82, 27);
    if (has("ties"))
      for (let j of [149, 3, -142]) box(118, j, 53, 38, 7, 9, silver);
    if ((!has("panel") && id !== "panel") || has("refit")) {
      const g = new T.Group();
      panel(g);
      g.position.z = 99;
      rig.add(g);
    }
    for (const [i, y] of [196, -209].entries())
      if (has("close") || (!has("open") && i > hits.length))
        screw(-227, y, 109);
    if (["open", "close", "panel", "refit"].includes(id)) depth = 110;
    else if (id === "posts") depth = 0;
    else if (id === "screws") depth = 16;
    else if (id === "gpuLock" || id === "ties") depth = 76;
    else if (id === "start" || id === "desktop") depth = 96;
    else depth = 42;
  } else if (scene === "board" || scene === "ram") {
    pcb();
    depth = 26;
  } else if (scene === "cpu") {
    const film = id === "film";
    box(0, 4, -20, 404, 383, 40, film ? ink : pcbMaterial(), 18);
    box(0, 4, 6, 285, 287, 18, silver, 10);
    box(0, 4, 17, 254, 255, 9, dark, 6);
    if (!film) {
      if (!has("cpu")) {
        box(0, 4, 22, 224, 224, 4, socketMaterial(board.socket === "AM4"));
        for (let j = 0; j < 5; j++)
          for (let k = 0; k < 4; k++)
            box(-32 + j * 16, 27 - k * 16, 24, 11, 6, 3, j % 2 ? grey : silver);
      }
      for (let k of [-1, 1])
        for (let j of [-1, 1]) screw(k * 126, j * 126 + 4, 16, 6);
      for (let j = 0; j < 12; j++) {
        disc(-173, -140 + j * 26, 8, 11, 16, ink);
        disc(-173, -140 + j * 26, 17, 9, 4, silver);
      }
      decal(rig, board.socket + "   /   CPU", 0, -161, 1, 152, 20);
    }
    if (has("cpu") && !film) part(0, parts[0], 0, 4, 33, 220, 226, 20);
    if (film) box(0, 4, 28, 253, 252, 14, 0xd9945b, 6);
    else {
      box(136, 5, 28, 6, 234, 9, grey);
      if (has("lock") && !has("frame")) box(128, 5, 38, 8, 230, 8, silver);
    }
    if (has("frame"))
      for (const j of [-1, 1]) {
        box(121 * j, 5, 36, 22, 265, 18, ink);
        box(0, 5 + j * 120, 36, 238, 20, 17, ink);
      }
    if (id === "cpu") {
      const arrow = disc(-109, -102, 28, 13, 7, orange, 3);
      arrow.rotation.z = 0.78;
    }
    depth = has("cpu") ? 46 : 28;
  } else if (scene === "device" || id === "mat") {
    box(0, -44, 0, 488, 242, 26, 0xb4916d, 10);
    box(0, 90, -24, 286, 172, 18, ink, 6);
    box(0, 90, -14, 270, 152, 5, grey);
    box(0, 5, -10, 34, 62, 12, ink);
    box(0, -19, -3, 110, 23, 10, ink);
    depth = 26;
  } else if (scene === "ports" || scene === "boot") {
    box(0, 10, -18, 494, 277, 29, pcbMaterial(), 9);
    if (s.mode === "plug") decal(rig, s.targets[0][2], 0, -57, 1, 148, 22);
    for (let j = 0; j < 8; j++) {
      box(-165 + j * 46, 110, 12, 32, 31, 23, ink, 2);
      disc(-162 + j * 47, -86, 12, 12, 28, silver);
    }
    for (const [i, [x, y, name]] of s.targets.entries()) {
      if (edgePort(rig, name, x - 310, 250 - y, false)) {
        if (hits.includes(i)) box(x - 310, 250 - y, 68, 94, 47, 36, ink, 5);
        continue;
      }
      const n = pinCount(name),
        cols = n > 4 ? n / 2 : n,
        pitch = Math.min(34, 210 / cols);
      const width = cols * pitch + 24,
        height = n > 4 ? 92 : 64;
      box(x - 310, 250 - y, 12, width, height, 27, dark, 6);
      box(x - 310, 250 - y, 27, width - 14, height - 14, 6, grey);
      for (let j = 0; j < n; j++)
        if (!missing(name, j)) {
          const px = x - 310 + ((j % cols) - (cols - 1) / 2) * pitch,
            py = 250 - y + (n <= 4 ? 0 : j >= cols ? -16 : 16);
          box(px, py, 31, pitch - 4, 27, 5, ink);
          box(px, py, 41, 6, 7, 22, brass);
        }
    }
    depth = 49;
  } else if (scene === "power" || scene === "rear") {
    const front = profile(parts[5]).depth / 2;
    const switching = id === "mains" && hits.length > 0;
    const supply = powerSupply(parts[5], { switchInstalled: !switching });
    rig.add(supply);
    if (scene === "power") {
      for (const x of [-180, 180])
        for (const y of [111, -118]) screw(x, y, front + 10, 10);
    }
    if (switching) {
      box(-83, 15, front + 40, 120, 86, 60, dark, 9);
      for (let i = 0; i < 5; i++)
        disc(-83, 15, front + 73 + i * 6, 21 - i, 4, grey);
      tube(
        [
          [-83, 15, front + 91],
          [-92, -79, front + 132],
          [-184, -163, front + 138],
        ],
        14,
        ink,
      );
    }
    depth = front + (scene === "rear" ? 6 : switching ? 21 : 12);
  } else if (scene === "radiator") {
    box(0, -10, 0, 416, 251, 60, ink, 10);
    for (let j of [-1, 1]) fan(j * 95, -10, 35, 92);
    depth = 68;
  } else if (scene === "heatsink") {
    part(7, parts[7], 0, 4, 0, 286, 270, 148);
    depth = 82;
  } else if (scene === "fan") {
    box(0, 4, -8, 301, 301, 16, ink, 9);
    if (id.startsWith("fans")) fan(0, 4, 25, 132);
    else disc(0, 4, 3, 123, 7, grey);
    depth = 67;
  }
  const targets = s.targets.map(([x, y]) => at(x, y, depth));
  if (s.mode === "driver" && id !== "open")
    for (const p of targets) {
      disc(p.x, p.y, p.z, 9, 4, silver);
      disc(p.x, p.y, p.z + 3, 5, 3, dark);
    }
  for (const i of hits) {
    const { x, y, z } = targets[i];
    if (s.mode === "paste") pasteDrop(rig, targets[i]);
    else if (id === "posts") disc(x, y, z, 10, 16, brass, 6);
    else if (id === "open") disc(x, y, z + 5, 8, 3, dark);
    else if (s.mode === "driver") screw(x, y, z + 4, 10);
    else if (id === "bracket") box(x, y, z, 14, 98, 14, silver, 3);
    else if (id === "ties") box(x, y, z, 38, 7, 9, silver);
    else if (id === "route")
      tube(
        [
          [-40, -175, 22],
          [110, -99, 36],
          [x, y, z],
        ],
        5,
        ink,
      );
    else if (id === "clips") box(x, y + 12, z, 13, 13, 14, orange);
  }
  return targets;
}

function pinCount(n) {
  return (
    {
      "ATX 24": 24,
      CPU_PWR: 8,
      "PCIe 6+2": 8,
      "16-pin GPU": 16,
      HD_AUDIO: 10,
      "USB 2.0": 10,
      "USB 3.x": 20,
      PWR_SW: 2,
      PLED: 2,
      HDD_LED: 2,
      RESET: 2,
    }[n] || 4
  );
}
function missing(n, i) {
  return (
    (n === "ARGB 5V" && i === 2) ||
    (n === "USB 2.0" && i === 4) ||
    (n === "USB 3.x" && i === 9) ||
    (n === "HD_AUDIO" && i === 8)
  );
}
function moving(s, parts, has, hits) {
  const item = new T.Group();
  const { box, disc, torus, part, tube, fan } = tools(item),
    id = s.id;
  if (s.mode === "driver" || s.mode === "paste") {
    const paste = s.mode === "paste";
    const rod = (x, len, r, color) => {
      const piece = disc(x, 0, 0, r, len, color);
      piece.rotation.y = Math.PI / 2;
      return piece;
    };
    rod(-78, 54, paste ? 5 : 6, silver);
    rod(-110, 11, 3, ink);
    for (let i = 0; i < 5; i++) rod(-45 + i * 4, 1.4, 15, grey);
    for (let j = 0; j < 9; j++)
      box(4 + j * 6, 10, 22, 1.4, j % 2 ? 5 : 9, 2, silver);
    decal(item, paste ? "THERMAL" : "PH 2", 29, -3, 26, 59, 15);

    rod(-33, 34, paste ? 10 : 14, ink);
    rod(30, 108, paste ? 21 : 24, paste ? silver : orange);
    rod(30, 75, paste ? 21.5 : 25, paste ? orange : ink);
    if (paste) {
      const plunger = new T.Group();
      plunger.name = "plunger";
      plunger.add(rod(97, 36, 9, grey), rod(119, 8, 24, silver));
      item.add(plunger);
    } else {
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        box(
          28,
          24 * Math.cos(a),
          24 * Math.sin(a),
          60,
          5,
          5,
          i === 0 ? orange : grey,
          2,
        ).rotation.x = a;
      }
      rod(90, 18, 21, ink);
      for (let j = 0; j < 5; j++) rod(61 + j * 4, 2, 26, grey);
    }
    item.rotation.z = -0.36;
  } else if (id === "mount") {
    populate(item, { scene: "board", targets: [] }, parts, has, []);
    item.children.forEach((m) => {
      m.position.x += 48;
      m.position.y -= 45;
    });
    item.scale.setScalar(0.48);
  } else if (id === "cpu") {
    part(0, parts[0], 0, 0, 0, 128, 128, 17);
    disc(-56, -56, 11, 6, 2, brass, 3).rotation.z = 0.78;
  } else if (id === "rad") {
    box(0, 0, 0, 218, 115, 26, ink, 6);
    for (const j of [-1, 1]) fan(52 * j, 0, 21, 50);
  } else if (id === "sink" && parts[7].rad) {
    disc(0, 0, 0, 62, 52, ink);
    torus(0, 0, 26, 52, 4, orange);
    for (const j of [-1, 1])
      tube(
        [
          [51, j * 11, 8],
          [84, j * 15, 7],
          [104, 46 + j * 11, -23],
        ],
        6,
        dark,
      );
  } else if (id === "mains" && !hits.length) {
    box(0, 0, 0, 116, 77, 62, ink, 10);
    for (let j = -1; j <= 1; j++) box(j * 30, j ? 0 : 10, 32, 14, 28, 4, dark);
    tube(
      [
        [0, -33, 0],
        [13, -66, -22],
        [109, -44, -40],
      ],
      12,
      ink,
    );
  } else if (id === "psu") item.add(baySupply(parts[5]));
  else if (id === "gpu") part(3, parts[3], 0, 0, 0, 263, 98, 60);
  else if (id.startsWith("ram")) {
    box(0, 0, 0, 223, 57, 14, ink, 3);
    for (let j = 0; j < 11; j++) box(-95 + j * 19, 0, 10, 15, 36, 6, grey, 2);
    for (let j = 0; j < 44; j++)
      if (j !== 20) box(-107 + 5 * j, -29, 6, 4, 10, 2, brass);
    box(0, 0, 15, 117, 27, 3, dark, 2);
    decal(
      item,
      parts[2].name.split(" ").slice(0, 2).join(" "),
      0,
      0,
      17,
      102,
      15,
    );
    for (let j of [-1, 1])
      for (let k = 0; k < 4; k++)
        box(j * (71 + k * 9), 0, 14, 4, 33, 4, silver).rotation.z = -0.27;
    box(0, 28, 4, 215, 7, 9, parts[2].name.includes("RGB") ? 0x66ceff : orange);
  } else if (id.startsWith("fanFit")) fan(0, 0, 0, 63);
  else if (id === "shield") {
    box(0, 0, 0, 185, 74, 8, silver, 3);
    for (let j = 0; j < 5; j++) box(-70 + j * 34, 0, 5, 20, 46, 4, dark);
  } else if (id === "posts") {
    disc(0, 0, 0, 34, 49, brass, 6);
    disc(0, 0, 25, 17, 4, ink);
    for (let j = 0; j < 6; j++) disc(0, 0, -28 - j * 4, 16, 3, brass);
  } else if (id === "refit" || id === "panel") {
    panel(item);
    item.scale.setScalar(0.3);
  } else if (id === "film") {
    box(0, 0, 0, 186, 150, 4, 0xf58046, 5);
    box(95, 0, 0, 22, 34, 5, orange);
  } else if (
    id === "bracket" ||
    id === "brace" ||
    id === "clips" ||
    id === "slots" ||
    id === "lever" ||
    (id === "lock" && s.mode === "slide")
  ) {
    box(0, 0, 0, 123, 24, 14, silver, 6);
    for (const j of [-1, 1]) disc(j * 48, 0, 9, 8, 8, dark);
  } else if (id === "frame" || id === "ties") {
    for (const j of [-1, 1]) {
      box(j * 55, 0, 0, 12, 122, 12, grey);
      box(0, j * 55, 0, 98, 12, 12, grey);
    }
  } else if (id === "backplate") box(0, 0, 0, 166, 106, 22, grey, 6);
  else if (id === "mains") return rocker();
  else if (id === "start" || id === "desktop") {
    box(0, 0, 0, 70, 64, 26, ink, 5);
    disc(0, 0, 15, 20, 8, orange);
  } else if (id === "os" || id === "input") {
    box(0, 0, 0, 112, 49, 22, ink, 5);
    box(-72, 0, 0, 34, 37, 12, silver);
    box(18, 0, 12, 53, 6, 3, orange);
  } else if (s.mode === "plug" || ["route", "pwm", "mains"].includes(id)) {
    const name = s.targets[0][2],
      n = pinCount(name),
      cols = n > 4 ? n / 2 : n,
      pitch = Math.min(30, 197 / cols);
    for (let j = 0; j < 5; j++)
      tube(
        [
          [-22 + j * 11, -16, -16],
          [-28 + j * 11, -52, -39],
          [-110 + j * 9, -68, -55],
        ],
        5,
        j === 2 ? orange : grey,
      );
    if (edgePort(item, name, 0, 0, true)) return item;
    box(0, 0, 0, cols * pitch + 20, n > 4 ? 76 : 48, 61, ink, 5);
    box(0, n > 4 ? 39 : 25, -3, 34, 8, 42, grey);
    for (let j = 0; j < n; j++)
      if (!missing(name, j)) {
        const x = ((j % cols) - (cols - 1) / 2) * pitch,
          y = n <= 4 ? 0 : j >= cols ? -16 : 16;
        box(x, y, 31, pitch - 3, 26, 5, grey);
        box(x, y, 34, pitch * 0.49, 15, 2, dark);
      }
  } else if (parts[s.index]) {
    const selected = part(
      s.index,
      parts[s.index],
      0,
      0,
      0,
      174,
      id.startsWith("ssd") ? 48 : 115,
      45,
    );
    if (id.startsWith("ssd")) selected.rotation.z = Math.PI;
  }
  return item;
}

// Draw repeated pins, fins and traces in batches. Keep moving or named
// pieces in their original local frame so that pivots remain independent.
function batch(group) {
  const byMaterial = new Map();
  for (const child of group.children) {
    if (child.isGroup) batch(child);
    if (!child.isMesh || child.name || child.material.transparent) continue;
    if (!byMaterial.has(child.material)) byMaterial.set(child.material, []);
    byMaterial.get(child.material).push(child);
  }
  for (const [material, list] of byMaterial) {
    if (list.length < 5) continue;
    const geometries = list.map((mesh) => {
      mesh.updateMatrix();
      const g = mesh.geometry.index
        ? mesh.geometry.toNonIndexed()
        : mesh.geometry.clone();
      return g.applyMatrix4(mesh.matrix);
    });
    const joined = mergeGeometries(geometries);
    geometries.forEach((g) => g.dispose());
    if (!joined) continue;
    for (const mesh of list) {
      group.remove(mesh);
      mesh.geometry.dispose();
    }
    group.add(new T.Mesh(joined, material));
  }
}

let renderer;
function surface(host) {
  if (!host.clientWidth) return;
  if (!renderer) {
    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    } catch {
      renderer = new SVGRenderer();
      renderer.setQuality("low");
    }
    renderer.setSize(720, 680, false);
  }
  host.append(renderer.domElement);
  return renderer;
}
const clamp = T.MathUtils.clamp;
export function workbench(host, step, parts, has, hits, drop, feedback, view) {
  const s = step || { id: "complete", scene: "case", targets: [] };
  const scene = new T.Scene(),
    rig = new T.Group(),
    camera = new T.OrthographicCamera(-360, 360, 340, -340, 1, 3000);
  camera.position.z = 1500;
  const key = new T.DirectionalLight(0xfffafa, 2.8);
  key.position.set(-4, 6, 8);
  scene.add(rig, key, new T.HemisphereLight(0xffffff, 0xe0d3c7, 2.2));
  const surfaceRenderer = surface(host);
  finish(scene, surfaceRenderer, 0.36);
  if (surfaceRenderer?.isWebGLRenderer) {
    surfaceRenderer.shadowMap.enabled = true;
    surfaceRenderer.shadowMap.type = T.PCFSoftShadowMap;
    key.castShadow = true;
    key.position.multiplyScalar(100);
    Object.assign(key.shadow.camera, {
      left: -430,
      right: 430,
      top: 430,
      bottom: -430,
      near: 20,
      far: 1950,
    });
    key.shadow.camera.updateProjectionMatrix();
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.normalBias = 1.1;
    key.shadow.bias = -0.00035;
    key.shadow.autoUpdate = false;
  }
  const idx = hits.length;
  const socket = populate(rig, s, parts, has, hits)[idx];
  const item = step ? moving(s, parts, has, hits) : null;
  if (surfaceRenderer?.isWebGLRenderer) {
    batch(rig);
    if (item) batch(item);
  }
  const fastener =
    s.mode === "driver" ? threadedScrew(rig, socket, s.id === "open") : null;
  const paste = s.mode === "paste" ? pasteDrop(rig, socket) : null;
  if (paste) paste.visible = false;
  const rotors = [];
  const power = ["start", "desktop", "complete"].includes(s.id);
  let light;
  if (power) {
    light = new T.PointLight(0xff8844, step ? 0 : 19000, 330);
    light.position.set(150, 20, 98);
    rig.add(light);
  }
  rig.traverse((o) => {
    if (power && o.name === "rotor") rotors.push(o);
    if (power && o.name === "rim") {
      o.material = o.material.clone();
      o.material.emissive.setHex(orange);
      o.material.emissiveIntensity = step ? 0 : 1.4;
    }
    if (o.isMesh && !o.material.transparent)
      o.receiveShadow = o.castShadow = true;
  });
  if (item) scene.add(item);
  const tool = ["driver", "paste"].includes(s.mode);
  const slide = s.mode === "slide" && !(s.id === "mains" && !idx);
  const remove = ["film", "panel"].includes(s.id) || (s.id === "slots" && !idx);
  const dock = vec(0, -245, 430),
    source = vec(),
    goal = vec(),
    pos = vec();
  const rear = s.scene === "rear" || s.scene === "power";
  rig.scale.setScalar(
    rear
      ? 0.9
      : !step
        ? 1.15
        : ["board", "ram"].includes(s.scene)
          ? 1.34
          : s.scene === "case"
            ? 0.9
            : 1.03,
  );
  rig.position.y = step ? 78 : 0;
  if (s.scene === "board" || s.scene === "ram") rig.position.set(65, 40, 0);
  const marker = (cls) => {
    const el = document.createElement("div");
    el.className = cls;
    host.append(el);
    return el;
  };
  const grab = item && marker("grab"),
    zone = item && marker("dropZone");
  function locate(el, p) {
    el.style.left = (360 + p.x) / 7.2 + "%";
    el.style.top = (340 - p.y) / 6.8 + "%";
  }
  function project() {
    key.shadow.needsUpdate = true;
    rig.rotation.set(
      view.pitch + (rear ? 0.12 : 0),
      view.yaw - (rear ? 0.14 : 0),
      -0.038,
    );
    if (!item) return;
    rig.updateMatrixWorld();
    const point = socket.clone().applyMatrix4(rig.matrixWorld);
    if (s.id === "lock" && slide)
      point.copy(
        rig.localToWorld(
          socket
            .clone()
            .add(vec(0, 59 * (1 - Math.cos(1.3)), 59 * Math.sin(1.3))),
        ),
      );
    point.z = dock.z;
    source.copy(slide ? point : dock);
    goal.copy(slide ? dock : point);
    if (slide && !remove) {
      const up = ["clips", "lever", "mains"].includes(s.id);
      goal.copy(source);
      goal.y = clamp(goal.y + (up ? 92 : -92), -285, 298);
    }
    locate(zone, goal);
    pos.copy(source);
  }
  if (item) {
    grab.tabIndex = 0;
    grab.setAttribute("role", "group");
    grab.setAttribute(
      "aria-label",
      s.tool +
        ". Use arrow keys to move and Enter to release. Escape to return.",
    );
    grab.setAttribute("aria-describedby", "message");
    grab.dataset.label = "Drag";
    zone.setAttribute("aria-hidden", "true");

    item.rotation.x = 0.23;
    item.rotation.y = -0.26;

    if (s.id === "film") item.scale.setScalar(1.2);
    if (s.id === "psu") {
      item.rotation.set(0.4, -0.53, -0.045);
      item.scale.setScalar(1.07);
    }

    if (s.id === "clips" || (s.id === "slots" && idx))
      item.scale.setScalar(0.45);
  }
  let gesture,
    keyboard = false,
    locked = false,
    frame;
  const rest = item?.rotation.clone();
  const idleSize = item?.scale.clone();
  const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const reduced = () => !window.requestAnimationFrame || preference?.matches;
  const bank = new T.Vector2();
  const tolerance = () => clamp((22 * 720) / (host.clientWidth || 720), 39, 54);
  const near = () =>
    pos.distanceTo(goal) <= tolerance() && pos.distanceTo(source) > 20;
  function render() {
    surfaceRenderer?.render(scene, camera);
  }
  function draw() {
    if (item) {
      const active = keyboard || !!gesture?.carry;
      item.rotation.copy(rest);
      item.scale.copy(idleSize);
      item.position.copy(pos);
      const lift = active ? Math.min(1, pos.distanceTo(source) / 110) : 0;
      const align = active ? clamp(1 - pos.distanceTo(goal) / 185, 0, 1) : 0;
      if (s.id === "panel") {
        item.rotation.copy(rig.rotation);
        item.scale.setScalar(0.88 - 0.57 * align);
      }
      if (s.id === "refit") item.scale.setScalar(0.3 + 0.58 * align);
      if (s.id === "mount") item.scale.setScalar(0.48 + 0.42 * align);
      if (s.id === "cpu" || s.id.startsWith("fanFit"))
        item.scale.setScalar(1 + 0.77 * align);
      if (s.id === "bracket" || s.id === "shield")
        item.rotation.z = (lift * Math.PI) / 2;
      if (s.id === "film") item.rotation.x = 0.23 + lift * 0.6;
      if (
        s.mode === "plug" ||
        s.id === "cpu" ||
        s.id === "mount" ||
        s.id === "refit"
      ) {
        item.rotation.x = 0.23 + (rig.rotation.x - 0.23) * align;
        item.rotation.y = -0.26 + (rig.rotation.y + 0.26) * align;
        item.rotation.z = rig.rotation.z * align;
      }
      if (tool) {
        item.rotation.x = 0.23;
        item.rotation.z = -0.36 - lift * Math.max(0, pos.x / 220) * 0.74;
        if (active)
          item.position.sub(vec(-114 * lift, 0, 0).applyEuler(item.rotation));
      }
      if (s.id.startsWith("ram")) item.rotation.z = (lift * Math.PI) / 2;
      if (s.id === "psu" && !reduced()) {
        item.rotation.y += lift * (1 - align) * 0.5;
        item.rotation.x += lift * (1 - align) * 0.17;
      }
      if (s.mode === "plug" && !reduced()) item.rotateY(-align * 1.25);
      if (s.id.startsWith("ssd") && !reduced()) item.rotateY(align * 0.48);
      if (slide && !remove) {
        const travel = clamp((pos.y - source.y) / (goal.y - source.y), 0, 1);
        const point = rig.localToWorld(socket.clone());
        item.position.copy(point);
        item.rotation.copy(rig.rotation);
        if (s.id === "lever" || s.id === "lock") {
          const a = (s.id === "lever" ? travel : 1 - travel) * 1.3;
          item.rotateZ(Math.PI / 2).rotateY(a);
          item.position.copy(
            rig.localToWorld(
              socket
                .clone()
                .add(vec(0, 59 * (1 - Math.cos(a)), 59 * Math.sin(a))),
            ),
          );
        } else if (s.id === "mains") {
          item.scale.setScalar(rig.scale.x);
          item.rotateX(0.23 - 0.46 * travel);
        } else if (power) {
          item.scale.setScalar(0.52);
          item.position.y -= travel * 10;
        } else {
          item.rotateX((travel - 0.5) * 1.1);
          item.position.y += (goal.y - source.y) * travel * 0.28;
        }
      } else if (!tool) {
        item.rotateZ(bank.x);
        item.rotateX(bank.y);
      }
      locate(grab, pos);
      host.classList.toggle("holding", !!active);
      zone.classList.toggle("fit", active && near());
    }
    render();
  }
  project();
  draw();
  // Spin up on the powered build only. Stop drawing when the page is hidden.
  if (!step && !reduced() && surfaceRenderer?.isWebGLRenderer) {
    let last = 0;
    function spin(now) {
      frame = requestAnimationFrame(spin);
      if (now - last < 32 || document.hidden || reduced()) return;
      last = now;
      rotors.forEach(
        (rotor, i) => (rotor.rotation.z = (i % 2 ? 1 : -1) * now * 0.005),
      );
      render();
    }
    frame = requestAnimationFrame(spin);
  }
  function reset(msg) {
    keyboard = false;
    gesture = null;
    bank.set(0, 0);
    pos.copy(source);
    draw();
    if (msg) feedback(msg);
  }
  function animate(duration, tick, done) {
    const start = performance.now();
    function stepFrame(now) {
      const t = reduced() ? 1 : clamp((now - start) / duration, 0, 1);
      tick(t);
      if (t < 1) frame = requestAnimationFrame(stepFrame);
      else {
        frame = null;
        done();
      }
    }
    frame = requestAnimationFrame(stepFrame);
  }
  function release() {
    if (!near()) {
      const message = "Drag the model to the orange ring and release there.";
      if (reduced()) return reset(message);
      locked = true;
      const from = pos.clone();
      animate(
        290,
        (t) => {
          pos.lerpVectors(from, source, 1 - (1 - t) ** 3);
          pos.y += 24 * Math.sin(Math.PI * t);
          bank.multiplyScalar(0.7);
          draw();
        },
        () => {
          locked = false;
          reset(message);
        },
      );
      return;
    }
    locked = true;
    const advance = () => drop(idx, keyboard);
    if (reduced()) return advance();
    host.classList.add("seating");
    const motion = placement({
      step: s,
      idx,
      rig,
      socket,
      item,
      camera,
      fastener,
      paste,
      rotors,
      light,
      goal,
    });
    animate(
      motion.duration,
      (t) => {
        motion.frame(t);
        key.shadow.needsUpdate = t < 0.32 || t > 0.72;
        render();
      },
      advance,
    );
  }
  const pointer = (e) => {
    const b = host.getBoundingClientRect();
    return vec(
      ((e.clientX - b.left) / b.width - 0.5) * 720,
      (0.5 - (e.clientY - b.top) / b.height) * 680,
      dock.z,
    );
  };
  function onModel(p) {
    if (!item) return false;
    if (p.distanceTo(source) < tolerance()) return true;
    const ray = new T.Raycaster(vec(p.x, p.y, 1000), vec(0, 0, -1));
    item.updateMatrixWorld();
    return !!ray.intersectObject(item, true).length;
  }
  host.onpointerdown = (e) => {
    if (locked || gesture || e.button !== 0) return;
    e.preventDefault();
    if (keyboard) reset();
    const from = pointer(e);
    gesture = { from, carry: onModel(from), id: e.pointerId, ...view };
    host.setPointerCapture?.(e.pointerId);
    if (gesture.carry) draw();
  };
  host.onpointermove = (e) => {
    if (locked || !gesture || gesture.id !== e.pointerId) return;
    const p = pointer(e);
    const diff = p.clone().sub(gesture.from);
    if (gesture.carry) {
      if (!reduced() && !slide && !tool) {
        bank.x = clamp((pos.x - p.x) * 0.003, -0.14, 0.14);
        bank.y = clamp((pos.y - p.y) * 0.003, -0.12, 0.12);
        bank.multiplyScalar(Math.min(1, p.distanceTo(goal) / 120));
      }
      pos
        .copy(source)
        .add(diff)
        .lerp(p, Math.min(1, diff.length() / 120));
    } else {
      view.yaw = clamp(gesture.yaw + diff.x * 0.005, -0.75, 0.75);
      view.pitch = clamp(gesture.pitch - diff.y * 0.005, -0.6, 0.6);
      project();
    }
    draw();
  };
  host.onpointerup = (e) => {
    if (locked || !gesture || gesture.id !== e.pointerId) return;
    if (
      gesture.carry &&
      pointer(e).distanceTo(gesture.from) > 16 &&
      pos.distanceTo(source) > 12
    ) {
      pos.copy(pointer(e));
      draw();
      release();
    } else reset();
  };
  host.onpointercancel = host.onlostpointercapture = (e) => {
    if (!locked && gesture?.id === e.pointerId) reset();
  };
  if (grab)
    grab.onkeydown = (e) => {
      if (locked || gesture) return;
      const arrow = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowDown: [0, -1],
        ArrowUp: [0, 1],
      }[e.key];
      if (arrow) {
        keyboard = true;
        const delta = e.shiftKey ? 10 : 35;
        pos.x = clamp(pos.x + arrow[0] * delta, -350, 350);
        pos.y = clamp(pos.y + arrow[1] * delta, -330, 330);
        draw();
        const { x, y } = goal.clone().sub(pos);
        feedback(
          near()
            ? "In position. Press Enter to release."
            : "Move " +
                [
                  Math.abs(y) > 24 && (y > 0 ? "up" : "down"),
                  Math.abs(x) > 24 && (x > 0 ? "right" : "left"),
                ]
                  .filter(Boolean)
                  .join(" and ") +
                ".",
        );
      } else if (e.key === "Escape") reset("Returned to start.");
      else if (keyboard && ["Enter", " "].includes(e.key)) release();
      else return;
      e.preventDefault();
    };
  return () => {
    if (frame) cancelAnimationFrame(frame);
    key.shadow.dispose();
    disposeModel(scene);
    surfaceRenderer?.renderLists?.dispose();
  };
}
