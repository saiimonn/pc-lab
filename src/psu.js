import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { blade, decal } from "./finish.js";

const shell = 0x303339,
  edge = 0x484c54,
  black = 0x101116,
  rubber = 0x1c1d22,
  metal = 0x8b909a,
  steel = 0xc6ccd5,
  copper = 0xbc7646;
const half = Math.PI / 2;
const at = (x, y, z) => new T.Vector3(x, y, z);

// Dimensions are in the workbench coordinate system. The AC panel faces +Z.
// These profiles distinguish the families without implying a measured pinout.
export function profile(p) {
  const quiet = p.name.startsWith("be quiet!");
  const msi = p.name.startsWith("MSI");
  const seasonic = p.name.startsWith("Seasonic");
  const depth = quiet ? 415 : p.capacity >= 1000 ? 400 : seasonic ? 360 : 376;
  return {
    depth,
    brand: quiet ? "be quiet!" : p.name.split(" ")[0].toUpperCase(),
    model: p.name.slice(quiet ? 10 : p.name.indexOf(" ") + 1),
    accent: quiet ? 0xf58331 : msi ? 0xe85447 : seasonic ? 0x5b98dc : 0xf4c551,
    bars: quiet || msi,
  };
}

// All edges of a cell have a lip and an inside wall. Open centers reveal
// the cooling fins behind the grille as the viewer rotates the supply.
function cutout(points, inset, depth) {
  const path = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
  const hole = new T.Path(
    points.map(([x, y]) => new T.Vector2(x * inset, y * inset)),
  );
  path.holes.push(hole);
  return new T.ExtrudeGeometry(path, { depth, bevelEnabled: false });
}

function face(parent, name, x = 0, y = 0, z = 0) {
  const group = new T.Group();
  group.name = name;
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

function detail(parent) {
  const materials = new Map();
  const add = (geometry, x, y, z, color) => {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({
          color,
          metalness: [metal, steel, copper].includes(color)
            ? 0.78
            : color === rubber
              ? 0.06
              : 0.39,
          roughness: color === steel ? 0.26 : color === rubber ? 0.72 : 0.43,
        }),
      );
    const mesh = new T.Mesh(geometry, materials.get(color));
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const box = (x, y, z, w, h, d, c, r = 0) =>
    add(
      r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d),
      x,
      y,
      z,
      c,
    );
  const disc = (x, y, z, r, d, c, n = 32) =>
    add(new T.CylinderGeometry(r, r, d, n).rotateX(half), x, y, z, c);
  const ring = (x, y, z, r, t, c) =>
    add(new T.TorusGeometry(r, t, 6, 64), x, y, z, c);
  function screw(x, y, z, r = 6) {
    disc(x, y, z - 1, r + 2, 2, black);
    disc(x, y, z, r, 3, metal);
    for (const a of [-0.4, half - 0.4])
      box(x, y, z + 1.6, r * 1.45, r * 0.32, 0.8, black).rotation.z = a;
  }
  return { add, box, disc, ring, screw };
}

// Merge the stationary surfaces once. Keep the rocker separate for dragging.
function pack(group) {
  const sets = new Map();
  for (const child of group.children) {
    if (child.isGroup) {
      pack(child);
      continue;
    }
    if (child.material.map) continue;
    const m = child.material;
    if (!sets.has(m)) sets.set(m, []);
    const g = child.geometry.index
      ? child.geometry.toNonIndexed()
      : child.geometry.clone();
    child.updateMatrix();
    sets.get(m).push(g.applyMatrix4(child.matrix));
  }
  for (const child of [...group.children])
    if (child.isMesh && !child.material.map) {
      group.remove(child);
      child.geometry.dispose();
    }
  for (const [material, geos] of sets) {
    const mesh = new T.Mesh(mergeGeometries(geos), material);
    group.add(mesh);
    geos.forEach((g) => g.dispose());
  }
}

export function rocker() {
  const g = new T.Group();
  g.name = "Power rocker";
  const { box, ring } = detail(g);
  box(0, 0, 0, 47, 78, 18, black, 5);
  for (const sign of [-1, 1])
    box(0, sign * 18, 9, 44, 39, 9, shell, 3).rotation.x = sign * 0.16;
  box(0, 18, 14.4, 3.5, 14, 1.4, steel).rotation.x = 0.16;
  ring(0, -18, 14.4, 7, 1.6, steel).rotation.x = -0.16;
  return g;
}

function exhaust(root, depth) {
  const panel = face(root, "Exhaust grille", 0, 0, depth / 2);
  const { box, disc, add, ring, screw } = detail(panel);
  box(0, -4, -32, 386, 241, 6, black);
  for (let i = -16; i <= 16; i++) {
    box(i * 11, 0, -17, 4, 203, 16, i % 5 === 0 ? metal : edge);
  }
  for (let i = 0; i < 9; i++) box(-175 + i * 9, -50, -14, 4, 70, 10, copper);
  const hex = cutout(
    Array.from({ length: 6 }, (_, i) => [
      10.1 * Math.sin((i * Math.PI) / 3),
      10.1 * Math.cos((i * Math.PI) / 3),
    ]),
    0.78,
    5,
  );
  for (let j = -6; j <= 6; j++)
    for (let i = -10; i <= 10; i++) {
      const x = (i + (j % 2) * 0.5) * 17.32,
        y = j * 15 - 4;
      if (
        Math.abs(x) > 175 ||
        (Math.abs(x + 83) < 86 && Math.abs(y - 15) < 61) ||
        (Math.abs(x - 107) < 45 && Math.abs(y - 12) < 62)
      )
        continue;
      add(hex, x, y, -3, edge);
    }
  for (const sign of [-1, 1]) {
    box(0, -4 + sign * 116, 0, 403, 29, 8, shell, 3);
    box(sign * 193, -4, 0, 21, 212, 8, shell, 3);
    box(0, -4 + sign * 128, 3, 389, 2, 2, metal);
    for (const y of [111, -118]) {
      disc(sign * 180, y, 4, 10, 4, black);
      ring(sign * 180, y, 6, 8, 1.6, metal);
    }
  }
  // Recessed IEC inlet, chamfered upper corners, contact blades and flange.
  const inlet = face(panel, "AC inlet", -83, 15, 0);
  const port = detail(inlet);
  port.box(0, 0, -10, 164, 111, 10, rubber, 7);
  port.box(0, 0, -3, 153, 103, 7, black, 5);
  port.box(0, 0, 1, 148, 99, 5, shell, 5);
  const outline = [
    [-59, -41],
    [59, -41],
    [59, 21],
    [40, 42],
    [-40, 42],
    [-59, 21],
  ];
  port.add(cutout(outline, 0.84, 11), 0, 0, 3, black);
  port.add(cutout(outline, 0.91, 3), 0, 0, 14, edge);
  port.add(cutout(outline, 0.78, 2), 0, 0, 16, rubber);
  port.box(0, -1, 4, 99, 53, 2, black);
  port.box(0, 24, 4, 77, 16, 2, black);
  for (let j = -1; j <= 1; j++) {
    port.box(j * 30, j ? -7 : 12, 9, 10, 20, 9, rubber, 1);
    port.box(j * 30, j ? -7 : 12, 16, 5, 15, 14, steel, 1);
  }
  for (const x of [-67, 67]) port.screw(x, 0, 6, 4);
  box(107, 12, 0, 84, 116, 12, rubber, 6);
  box(107, 12, 7, 74, 104, 9, edge, 5);
  box(107, 12, 13, 63, 94, 6, black, 5);
  for (const x of [78, 136]) box(x, 12, 17, 4, 89, 6, shell, 1);
  for (const x of [-138, 54]) screw(x, -119, 5, 4);
  box(-83, -56, 4, 131, 20, 4, black, 2);
  decal(panel, "AC INPUT", -83, -56, 6.5, 103, 14);
}

function intake(root, style) {
  const top = face(root, "Intake fan", 0, 125, 0);
  top.rotation.x = -half;
  const { add, disc, ring, box, screw } = detail(top);
  const radius = style.bars ? 155 : 149;
  disc(0, 0, -43, radius + 7, 7, black, 64);
  for (let i = 0; i < 9; i++)
    add(blade(radius, (2 * i * Math.PI) / 9), 0, 0, -25, edge);
  disc(0, 0, -21, 44, 33, rubber);
  ring(0, 0, -3, 37, 2, metal);
  const plate = new T.Shape();
  const d = style.depth / 2 - 4;
  plate.moveTo(-202, -d);
  plate.lineTo(202, -d);
  plate.lineTo(202, d);
  plate.lineTo(-202, d);
  plate.closePath();
  const hole = new T.Path();
  hole.absarc(0, 0, radius, 0, 2 * Math.PI, true);
  plate.holes.push(hole);
  add(
    new T.ExtrudeGeometry(plate, {
      depth: 5,
      bevelEnabled: false,
      curveSegments: 32,
    }),
    0,
    0,
    -4,
    shell,
  );
  ring(0, 0, 1, radius, 5, black);
  ring(0, 0, 3, radius + 6, 1.7, metal);
  for (const sign of [-1, 1]) {
    for (const side of [-1, 1]) screw(174 * sign, (d - 18) * side, 3, 7);
    for (let i = -6; i <= 6; i++)
      box(178 * sign, i * 16, 2, 21, 6, 2, black, 1);
  }
  if (style.bars) {
    for (let j = -10; j <= 10; j++)
      box(
        j * 14,
        0,
        7,
        6,
        2 * Math.sqrt(radius ** 2 - (j * 14) ** 2),
        7,
        edge,
        2,
      );
  } else {
    for (let j = 0; j < 4; j++)
      box(0, 0, 5, 6, 2 * radius, 6, edge, 2).rotation.z =
        (Math.PI * (j + 0.5)) / 4;
    for (let j = 0; j < 8; j++) ring(0, 0, 10, 38 + j * 15, 2.1, metal);
  }
  disc(0, 0, 10, 36, 9, black);
  ring(0, 0, 15, 31, 2.2, style.accent);
  decal(top, style.brand, 0, 0, 16, 52, 12);
}

function sides(root, style, p) {
  for (const sign of [-1, 1]) {
    const panel = face(root, "Rating plate", sign * 205, 0, 0);
    panel.rotation.y = sign * half;
    const { box, screw } = detail(panel);
    const w = style.depth;
    box(0, -4, -5, w, 260, 10, shell, 4);
    for (const j of [-1, 1]) {
      box(0, -4 + j * 118, 1, w - 5, 10, 4, edge, 2);
      for (const k of [-1, 1]) screw(j * (w / 2 - 22), k * 96 - 4, 2);
    }
    box(0, -4, 1, w - 66, 150, 4, black, 5);
    box(0, -4, 4, w - 76, 140, 4, rubber, 4);
    for (let i = 0; i < 6; i++)
      box(
        w / 2 - 70 - i * 13,
        -4,
        7,
        6,
        126,
        2,
        i === 0 ? style.accent : edge,
      ).rotation.z = -0.25;
    box(-w / 2 + 61, -4, 7, 6, 111, 2, style.accent);
    decal(panel, style.brand, -36, 31, 7.8, 144, 22);
    decal(panel, style.model, -36, -8, 7.8, 155, 41);
    decal(panel, p.capacity + " W", -36, -49, 7.8, 102, 17, "#b5b9be");
  }
}

function cablePanel(root, depth) {
  const panel = face(root, "Modular sockets", 0, 0, -depth / 2);
  panel.rotation.y = Math.PI;
  const { box, screw } = detail(panel);
  box(0, -4, 0, 403, 253, 8, shell, 4);
  for (const i of [-1, 1])
    for (const j of [-1, 1]) screw(182 * i, 105 * j - 4, 5, 6);
  for (const [row, label, blocks] of [
    [
      79,
      "MOTHERBOARD",
      [
        [-55, 9],
        [80, 5],
      ],
    ],
    [
      0,
      "CPU / PCIe",
      [
        [-135, 4],
        [-45, 4],
        [45, 4],
        [135, 4],
      ],
    ],
    [
      -80,
      "SATA / PERIPHERAL",
      [
        [-120, 3],
        [-40, 3],
        [40, 3],
        [120, 3],
      ],
    ],
  ]) {
    decal(panel, label, 0, row - 33, 5, 152, 15);
    for (const [x, cols] of blocks) {
      box(x, row, 10, cols * 16 + 9, 42, 16, black, 2);
      box(x, row + 23, 13, 17, 6, 12, edge, 1);
      for (let i = 0; i < cols; i++)
        for (const sign of [-1, 1]) {
          const xx = x + (i - (cols - 1) / 2) * 16;
          box(xx, row + sign * 8, 18, 13, 13, 3, edge);
          box(xx, row + sign * 8, 20, 10, 10, 2, black);
          box(xx, row + sign * 8, 21, 4, 4, 1, metal);
        }
    }
  }
}

function chassis(p) {
  const style = profile(p),
    root = new T.Group();
  const { box } = detail(root);
  box(0, -26, -16, 401, 218, style.depth - 36, black, 7);
  box(0, -132, 0, 410, 10, style.depth, shell, 3);
  const bottom = face(root, "Base", 0, -137, 0);
  bottom.rotation.x = half;
  const plate = detail(bottom);
  for (const j of [-1, 1]) {
    plate.box(0, j * 142, 1, 374, 7, 3, edge, 1);
    for (const k of [-1, 1]) plate.screw(j * 177, k * 163, 3);
  }
  plate.box(0, 0, 1, 285, 184, 2, rubber, 3);
  decal(bottom, p.name, 0, 49, 2.4, 241, 29);
  decal(bottom, p.capacity + " W", 0, 2, 2.4, 129, 32);
  decal(bottom, "AC INPUT    /    DC OUTPUT", 0, -48, 2.4, 207, 15);
  intake(root, style);
  sides(root, style, p);
  cablePanel(root, style.depth);
  exhaust(root, style.depth);
  pack(root);
  return root;
}

// The workbench rebuilds the scene after each drop. Reuse the last packed
// design but give each scene its own disposable GPU resources.
let template, previous;
export function powerSupply(p, { switchInstalled = true } = {}) {
  if (previous !== p.name) {
    template = chassis(p);
    previous = p.name;
  }
  const root = template.clone();
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry = o.geometry.clone();
    o.material = o.material.clone();
    if (o.material.map) o.material.map = o.material.map.clone();
  });
  root.name = p.name;
  if (switchInstalled) {
    const button = rocker();
    button.position.set(107, 12, profile(p).depth / 2 + 21);
    button.rotation.x = 0.23;
    root.add(button);
  }
  return root;
}
