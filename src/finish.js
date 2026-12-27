import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// Bake a small studio once per WebGL context. No network textures are needed.
const studios = new WeakMap();
export function finish(scene, renderer, intensity = 0.44) {
  if (!renderer?.isWebGLRenderer) return;
  if (!studios.has(renderer)) {
    const room = new RoomEnvironment();
    const pmrem = new T.PMREMGenerator(renderer);
    const light = pmrem.fromScene(room, 0.035);
    studios.set(renderer, light);
    room.dispose();
    pmrem.dispose();
  }
  scene.environment = studios.get(renderer).texture;
  scene.environmentIntensity = intensity;
}

// Sweep the profile from hub to rim, twisting the leading edge as it rises.
export function blade(r, angle) {
  const g = new T.PlaneGeometry(1, 1, 9, 5);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) + 0.5,
      v = p.getY(i);
    const a = angle + 0.64 * u * u + v * (0.42 + 0.21 * u);
    const rr = r * (0.19 + 0.71 * u - 0.17 * u ** 5 * v * v);
    p.setXYZ(
      i,
      rr * Math.cos(a),
      rr * Math.sin(a),
      r * ((0.2 - 0.079 * u) * v + 0.09 * (0.25 - v * v)),
    );
  }
  g.computeVertexNormals();
  return g;
}

function canvas(w, h, draw) {
  if (typeof document === "undefined") return;
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  const c = el.getContext("2d");
  if (!c) return;
  draw(c);
  const texture = new T.CanvasTexture(el);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function decal(parent, text, x, y, z, w, h, ink = "#e6ebec") {
  const map = canvas(512, 96, (c) => {
    c.fillStyle = ink;
    c.font = "bold 78px monospace";
    c.textAlign = "center";
    c.fillText(text, 256, 75, 502);
  });
  if (!map) return;
  const o = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}

// The artwork is scaled to the board. Vias and passive footprints stay fine
// enough to read in close-up without adding thousands of tiny meshes.
export function pcbMaterial() {
  const map = canvas(1024, 1024, (c) => {
    c.fillStyle = "#20272b";
    c.fillRect(0, 0, 1024, 1024);
    c.strokeStyle = "#788282";
    c.lineWidth = 2;
    c.strokeRect(9, 9, 1006, 1006);
    for (let i = 0; i < 26; i++) {
      c.save();
      c.translate(20 + ((i * 233) % 975), 10 + ((i * 127) % 996));
      c.rotate(((i % 4) * Math.PI) / 2);
      for (let j = 0; j < 9; j++) {
        const y = j * 6,
          d = 60 + ((i * 31) % 137);
        c.strokeStyle = j % 3 ? "#424b50" : "#384344";
        c.lineWidth = 2.2;
        c.beginPath();
        c.moveTo(0, y);
        c.lineTo(d - j * 2, y);
        c.lineTo(d + 59 - j * 2, y + 59);
        c.lineTo(d + 124, y + 59);
        c.stroke();
        c.fillStyle = "#99875f";
        c.fillRect(d + 124, y + 57, 4, 4);
      }
      c.restore();
    }
    for (let i = 0; i < 104; i++) {
      const x = 23 + ((i * 223) % 946),
        y = 41 + ((i * 277) % 917);
      c.fillStyle = "#a5b0b5";
      c.font = "9px monospace";
      c.fillText("R" + (17 + i), x, y - 4);
      for (let j = 0; j < (i % 6) + 1; j++) {
        const px = x + j * 9;
        c.fillStyle = "#9d9a8a";
        c.fillRect(px, y, 5, 12);
        c.fillStyle = i % 2 ? "#0e1010" : "#63544c";
        c.fillRect(px, y + 3, 5, 6);
      }
    }
    for (let i = 0; i < 84; i++) {
      for (const y of [18, 999]) {
        c.fillStyle = "#aba692";
        c.fillRect(13 + i * 12, y, 6, 5);
      }
    }
  });
  return new T.MeshStandardMaterial({
    color: map ? 0xffffff : 0x22292d,
    map: map || null,
    metalness: 0.28,
    roughness: 0.46,
  });
}
export function ventMaterial() {
  const map = canvas(512, 256, (c) => {
    c.fillStyle = "#3e4246";
    c.fillRect(0, 0, 512, 256);
    for (let row = 0; row < 18; row++)
      for (let j = 0; j < 28; j++) {
        const x = (j + 0.5 * (row % 2)) * 19,
          y = row * 16;
        c.beginPath();
        for (let k = 0; k < 6; k++)
          c.lineTo(
            x + 8 * Math.sin((k * Math.PI) / 3),
            y + 8 * Math.cos((k * Math.PI) / 3),
          );
        c.closePath();
        c.fillStyle = "#090a0b";
        c.fill();
        c.strokeStyle = "#67696b";
        c.lineWidth = 0.8;
        c.stroke();
      }
  });
  return new T.MeshStandardMaterial({
    color: map ? 0xffffff : 0x212225,
    map: map || null,
    roughness: 0.56,
    metalness: 0.52,
  });
}

// A patterned insert distinguishes the AM4 holes from spring contact pads.
export function socketMaterial(am4) {
  const map = canvas(768, 768, (c) => {
    c.fillStyle = am4 ? "#514f4b" : "#292723";
    c.fillRect(0, 0, 768, 768);
    for (let row = 0; row < 42; row++)
      for (let col = 0; col < 42; col++) {
        if (col >= 13 && col < 29 && row >= 13 && row < 29) continue;
        const x = 15 + 18 * col,
          y = 15 + 18 * row;
        if (am4) {
          c.fillStyle = "#aba180";
          c.fillRect(x - 6, y - 6, 12, 12);
          c.fillStyle = "#0f1012";
          c.fillRect(x - 5, y - 5, 10, 10);
        } else {
          c.fillStyle = "#956438";
          c.fillRect(x - 6, y - 6, 13, 12);
          c.fillStyle = "#efc981";
          c.fillRect(x - 5, y - 4, 10, 7);
          c.fillStyle = "#fff2be";
          c.fillRect(x - 3, y - 4, 6, 3);
        }
      }
  });
  return new T.MeshStandardMaterial({
    color: map ? 0xffffff : 0xc5a66f,
    map: map || null,
    roughness: 0.36,
    metalness: 0.68,
  });
}
