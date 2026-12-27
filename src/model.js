import { powerSupply, profile } from "./psu.js";
import { finish, blade, pcbMaterial, ventMaterial } from "./finish.js";
import { replica, disposeModel } from "./replica.js";
import { resolve, models } from "./catalog";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function computer(stage, choose, thumbnail) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  const canvas = renderer.domElement;
  stage.prepend(canvas);
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 90);
  finish(scene, renderer, 0.32);
  scene.add(new T.HemisphereLight(0xffffff, 0xffe4bf, 1.65));
  for (const [x, y, z, p] of [
    [3, 6, 4, 2.3],
    [-4, 1, 3, 1.1],
    [2, 2, -4, 2],
  ]) {
    const l = new T.DirectionalLight(0xfff8ee, p);
    l.position.set(x, y, z);
    scene.add(l);
  }
  const black = 0x292925,
    dark = 0x161614,
    gray = 0x494944,
    silver = 0xadaea4,
    light = 0xe2ded2,
    mint = 0xff632c;
  const mats = new Map(),
    groups = Array.from({ length: 8 }, () => new T.Group());
  scene.add(...groups);
  let part = 6;
  function mesh(g, c, x, y, z, a = 0, b = 0, r = 0) {
    if (!mats.has(c))
      mats.set(
        c,
        c.isMaterial
          ? c
          : new T.MeshStandardMaterial({
              color: c,
              metalness: 0.29,
              roughness: 0.56,
              emissive: c === mint ? 0xb33100 : 0,
            }),
      );
    const o = new T.Mesh(g, mats.get(c));
    o.position.set(x, y, z);
    o.rotation.set(a, b, r);
    groups[part].add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, c = black, r = 0) =>
    mesh(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      c,
      x,
      y,
      z,
    );
  const disc = (x, y, z, r, d, c, b = 0) =>
    mesh(
      new T.CylinderGeometry(r, r, d, 40).rotateX(Math.PI / 2),
      c,
      x,
      y,
      z,
      0,
      b,
    );
  const ring = (x, y, z, r, t, c, b = 0) =>
    mesh(new T.TorusGeometry(r, t, 10, 64), c, x, y, z, 0, b);
  function print(str, x, y, z, w, h, c = "white") {
    const el = document.createElement("canvas");
    el.width = 512;
    el.height = 96;
    const ctx = el.getContext("2d");
    ctx.fillStyle = c;
    ctx.font = "bold 78px Arial";
    ctx.textAlign = "center";
    ctx.fillText(str, 256, 78, 502);
    const map = new T.CanvasTexture(el);
    map.colorSpace = T.SRGBColorSpace;
    mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map, transparent: true }),
      x,
      y,
      z,
    );
  }
  function cable(points, t = 0.024, c = dark) {
    mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p))),
        28,
        t,
        8,
      ),
      c,
      0,
      0,
      0,
    );
  }
  // Open side, top vents, corner rails and feet
  box(0, 0, -0.94, 4, 4.2, 0.14, black, 0.035);
  for (const i of [-1, 1]) {
    box(0, i * 2.06, 0, 4.14, 0.13, 2.06, black, 0.035);
    box(i * 2, 0, 0, 0.13, 4.14, 2.04, black, 0.025);
    for (const j of [-1, 1]) {
      box(i * 1.69, -2.19, j * 0.73, 0.38, 0.16, 0.37, dark, 0.03);
      disc(i * 1.992, j * 1.99, 1.031, 0.043, 0.016, gray);
      disc(i * 1.992, j * 1.99, 1.041, 0.019, 0.01, dark);
    }
  }
  box(-0.23, 2.131, 0, 3.05, 0.015, 1.61, ventMaterial());
  for (let i = 0; i < 59; i++)
    box(-1.71 + i * 0.051, 2.143, 0, 0.016, 0.01, 1.6, gray);
  for (let i = 0; i < 3; i++)
    box(1.69, 2.13, 0.46 - i * 0.23, 0.085, 0.022, 0.158, dark);
  mesh(
    new T.CylinderGeometry(0.088, 0.088, 0.022, 30),
    mint,
    1.69,
    2.136,
    -0.42,
  );
  for (let i = 0; i < 10; i++)
    box(-1.89, -0.92 + i * 0.157, 0.14, 0.115, 0.105, 1.55, gray);
  function fan(x, y, z, R, rot) {
    let start = groups[part].children.length;
    box(0, 0, 0, 2 * R, 2 * R, 0.15, dark, 0.055);
    disc(0, 0, 0.085, R * 0.96, 0.04, gray);
    for (let i = 0; i < 9; i++) {
      const a = (i * 2 * Math.PI) / 9;
      mesh(blade(R, a), 0x595b5f, 0, 0, 0.13);
    }
    ring(0, 0, 0.153, 0.89 * R, 0.036, 0x943d22);
    ring(0, 0, 0.18, 0.89 * R, 0.019, mint);
    ring(0, 0, 0.172, 0.82 * R, 0.008, 0xffc294);
    disc(0, 0, 0.16, 0.29 * R, 0.084, black);
    disc(0, 0, 0.206, 0.205 * R, 0.014, gray);
    ring(0, 0, 0.218, 0.21 * R, 0.007, mint);
    for (let i of [-1, 1])
      for (let j of [-1, 1])
        disc(i * 0.86 * R, j * 0.86 * R, 0.083, 0.026, 0.02, gray);
    const m = new T.Matrix4().makeRotationY(rot).setPosition(x, y, z);
    groups[part].children.slice(start).forEach((o) => o.applyMatrix4(m));
  }
  box(2.071, 0, 0, 0.045, 4.09, 1.94, dark);
  for (let y of [-1.31, 0, 1.31]) fan(2.13, y, 0, 0.65, Math.PI / 2);
  for (let i of [-1, 1]) {
    box(2.18, 0, i * 0.87, 0.29, 4.21, 0.26, black, 0.03);
    box(2.18, i * 2.055, 0, 0.29, 0.14, 1.83, black, 0.025);
  }
  fan(-1.79, 1.31, 0.15, 0.54, Math.PI / 2);
  for (let y of [-0.34, 0.95]) fan(1.77, y, 0.06, 0.63, -Math.PI / 2);
  box(0.01, -1.072, 0.01, 3.87, 0.045, 1.96, gray);
  for (let i = 0; i < 30; i++)
    box(0.18 + i * 0.05, -1.043, 0.14, 0.024, 0.01, 1.37, dark);
  box(1, -1.57, 0.94, 1.89, 0.91, 0.11, black);
  for (let i = 0; i < 26; i++)
    box(0.38 + i * 0.052, -1.565, 1, 0.024, 0.53, 0.015, dark);
  part = 1;
  box(-0.5, 0.395, -0.68, 2.72, 2.76, 0.09, pcbMaterial());
  for (let i = 0; i < 26; i++) {
    let x = -1.73 + i * 0.097;
    box(x, 0.38, -0.628, 0.009, 2.62, 0.01, gray);
    for (let j = 0; j < 6; j++)
      box(
        x,
        -0.82 + j * 0.48,
        -0.612,
        0.042,
        0.065,
        0.025,
        j % 2 ? silver : dark,
      );
  }
  for (let i = 0; i < 9; i++) {
    box(-1.14 + i * 0.13, 1.57, -0.52, 0.105, 0.21, 0.2, gray);
    disc(-1.17 + i * 0.13, 1.378, -0.507, 0.046, 0.15, silver);
    disc(-1.32, 0.24 + i * 0.12, -0.508, 0.044, 0.16, light);
  }
  box(-1.6, 0.91, -0.46, 0.37, 1.49, 0.37, gray, 0.028);
  for (let i = 0; i < 17; i++)
    box(-1.61, 0.39 + i * 0.073, -0.262, 0.33, 0.034, 0.075, black);
  box(0.48, -0.48, -0.5, 0.56, 0.53, 0.23, gray);
  for (let i = 0; i < 8; i++)
    box(0.48, -0.69 + i * 0.06, -0.362, 0.52, 0.031, 0.055, black);
  for (let i = 0; i < 3; i++)
    box(
      -0.95,
      -0.85 + i * 0.19,
      -0.536,
      1.56,
      0.074,
      0.16,
      i === 1 ? gray : dark,
    );
  for (let i = 0; i < 8; i++)
    cable(
      [
        [0.77, 0.99 - i * 0.043, -0.41],
        [1.15, 0.98 - i * 0.043, 0.05],
        [1.35, 0.96 - i * 0.043, -0.24],
        [1.36, 0.95 - i * 0.043, -0.89],
      ],
      0.019,
      i % 2 ? dark : gray,
    );
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 12; i++)
      box(
        0.76 + sign * 0.035,
        0.68 + i * 0.062,
        -0.542,
        0.043,
        0.045,
        0.13,
        dark,
      );
  }
  disc(0.06, -0.6, -0.6, 0.165, 0.06, dark);
  disc(0.06, -0.6, -0.556, 0.14, 0.04, silver);
  ring(0.06, -0.6, -0.53, 0.126, 0.009, light);
  for (let i = 0; i < 8; i++)
    box(
      -1.73 + i * 0.103,
      -0.924,
      -0.54,
      0.072,
      0.062,
      0.075,
      i % 2 ? silver : black,
    );
  part = 0;
  box(-0.73, 0.913, -0.526, 0.996, 0.959, 0.146, dark);
  box(-0.73, 0.913, -0.42, 0.883, 0.866, 0.12, silver, 0.025);
  box(-0.73, 0.913, -0.33, 0.798, 0.786, 0.08, 0x40614a);
  box(-0.73, 0.913, -0.26, 0.714, 0.701, 0.1, light, 0.046);
  print("RYZEN", -0.73, 0.91, -0.201, 0.59, 0.148, "#323842");
  for (let i of [-1, 1])
    for (let j of [-1, 1])
      disc(-0.73 + i * 0.446, 0.91 + j * 0.419, -0.435, 0.033, 0.034, silver);
  part = 2;
  for (let i = 0; i < 4; i++) {
    let x = -0.025 + i * 0.182;
    box(x, 0.9, -0.524, 0.123, 1.569, 0.174, dark);
    for (let j of [-1, 1])
      box(x, 0.9 + j * 0.75, -0.417, 0.117, 0.083, 0.08, silver);
    if (i % 2) {
      box(x, 0.9, -0.313, 0.106, 1.367, 0.433, gray, 0.02);
      box(x, 0.9, -0.084, 0.079, 1.332, 0.053, mint, 0.022);
      for (let j = 0; j < 12; j++)
        box(x - 0.056, 0.334 + j * 0.098, -0.275, 0.017, 0.036, 0.313, dark);
    }
  }
  part = 4;
  box(-0.753, 0.163, -0.45, 1.374, 0.254, 0.093, black, 0.018);
  for (let i = 0; i < 4; i++)
    box(-1.21 + i * 0.297, 0.163, -0.389, 0.245, 0.194, 0.048, dark);
  print("NVMe", -0.808, 0.16, -0.359, 0.507, 0.115);
  disc(-0.14, 0.163, -0.38, 0.042, 0.047, silver);
  part = 3;
  box(-0.413, -0.326, 0.122, 2.956, 0.52, 1.528, dark, 0.045);
  box(-0.413, -0.057, 0.126, 2.91, 0.045, 1.461, gray, 0.018);
  for (let i = 0; i < 27; i++)
    box(-1.73 + i * 0.097, -0.029, 0.13, 0.052, 0.019, 1.21, black);
  for (let i = 0; i < 59; i++)
    box(-1.79 + i * 0.047, -0.34, 0.894, 0.019, 0.276, 0.028, silver);
  box(-0.43, -0.323, 0.933, 2.94, 0.415, 0.064, black, 0.025);
  box(-1.151, -0.153, 0.971, 1.316, 0.022, 0.019, mint);
  print("GEFORCE RTX", -0.854, -0.337, 0.972, 1.639, 0.158);
  for (let i = 0; i < 8; i++)
    box(0.452 + i * 0.067, -0.322, 0.977, 0.029, 0.259, 0.02, gray).rotation.z =
      -0.37;
  for (let i = 0; i < 6; i++)
    cable(
      [
        [0.049 + i * 0.045, -0.3, 0.93],
        [0.06 + i * 0.045, -0.35, 1.075],
        [0.103 + i * 0.045, -0.724, 1.081],
        [0.16 + i * 0.045, -0.93, 0.85],
        [0.24 + i * 0.045, -1.19, 0.65],
      ],
      0.021,
      i % 2 ? black : gray,
    );
  part = 7;
  for (let i = 0; i < 22; i++)
    box(-0.73, 0.42 + i * 0.047, 0.12, 1.05, 0.025, 0.65, silver);
  for (let i of [-1, 1])
    for (let j of [-1, 1])
      disc(-0.73 + i * 0.4, 0.91 + j * 0.4, 0.13, 0.045, 0.72, gray);
  fan(-0.73, 0.91, 0.51, 0.55, 0);
  // Batch static meshes by material for each removable part
  for (let group of groups) {
    const batches = new Map();
    for (let o of group.children) {
      o.updateMatrix();
      const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
      g.applyMatrix4(o.matrix);
      if (!batches.has(o.material)) batches.set(o.material, []);
      batches.get(o.material).push(g);
    }
    group.clear();
    for (const [mat, geos] of batches)
      group.add(new T.Mesh(mergeGeometries(geos), mat));
  }
  function fitSupply(p) {
    const bay = groups[5];
    if (bay.userData.model === p) return;
    disposeModel(bay);
    bay.clear();
    bay.userData.model = p;
    if (!p) return;
    const obj = powerSupply(p);
    obj.rotation.y = -Math.PI / 2;
    obj.position.set(-0.95, -1.56, 0.07);
    obj.scale.set(0.00424, 0.00332, 1.82 / (profile(p).depth + 62));
    bay.add(obj);
  }
  fitSupply(models[5][0]);
  const anchors = [
    [-0.93, 1.08, -0.19],
    [-1.54, 0.48, -0.25],
    [0.51, 1, -0.05],
    [-1.74, -0.32, 1],
    [-0.15, 0.155, -0.355],
    [-1.59, -1.54, 1],
    [2.28, 1.37, 0.15],
    [-0.73, 0.91, 0.73],
  ];
  let yaw = 0.56,
    pitch = 0.29,
    zoom = 1,
    spread = false,
    w,
    h,
    active = 0;
  const shifts = [
    [-0.18, 0.38, 1.9],
    [-0.77, 0.32, 0.45],
    [0.95, 0.53, 1.25],
    [-0.72, -0.4, 1.29],
    [0.37, 0.07, 1.6],
    [-0.66, -0.48, 0.82],
    [0, 0, 0],
    [-0.48, 0.42, 3.3],
  ];

  // Optional internal components use the same geometry as the product viewer.
  const addons = new Map();
  function syncHardware() {
    const mounts = new Map([
      [8, [-0.7, -0.76, -0.36, 1.2]],
      [9, [1.42, 0.55, -0.62, 0.71]],
      [10, [0.99, -1.55, 1.03, 1.02]],
      [11, [0.01, 1.74, 0.3, 2.13]],
      [12, [1.35, -0.56, -0.52, 0.65]],
      [15, [0.92, -0.91, 0.82, 0.4]],
    ]);
    let slot = 0;
    for (let i = 16; i <= 20; i++)
      if (installed[i]?.detail.startsWith("PCIe"))
        mounts.set(i, [-1.09, -0.66 - slot++ * 0.14, 0.05, 1.55]);
    if (installed[7]?.rad) mounts.set(7, [-0.44, 1.24, 0.31, 2.15]);
    if (installed[13]) mounts.set(13, [1.74, 0.18, 0.84, 0.57]);
    for (const [i, obj] of addons)
      if (!mounts.has(i) || obj.userData.model !== installed[i]) {
        scene.remove(obj);
        disposeModel(obj);
        addons.delete(i);
      }
    for (const [i, [x, y, z, width]] of mounts) {
      if (!installed[i]) continue;
      let obj = addons.get(i);
      if (!obj) {
        obj = replica(i, installed[i]);
        obj.userData.model = installed[i];
        const b = new T.Box3().setFromObject(obj);
        const factor = width / b.getSize(new T.Vector3()).x;
        obj.scale.setScalar(factor);
        if (i === 11 || i >= 16) obj.rotation.x = -Math.PI / 2;
        scene.add(obj);
        addons.set(i, obj);
      }
      obj.userData.anchor = [x, y, z];
    }
  }
  // Generate the parts index from the same geometry as the workstation.
  const centers = groups.map((g) =>
    new T.Box3().setFromObject(g).getCenter(new T.Vector3()),
  );
  const sizes = groups.map((g) =>
    new T.Box3().setFromObject(g).getSize(new T.Vector3()).length(),
  );
  renderer.setSize(210, 146, false);
  groups.forEach((g, i) => {
    groups.forEach((o) => (o.visible = o === g));
    const extent = sizes[i] * 0.45;
    cam.top = extent;
    cam.bottom = -extent;
    cam.left = -extent * 1.44;
    cam.right = -cam.left;
    cam.position.copy(centers[i]).add(new T.Vector3(i === 2 ? 8 : 5, 5, 10));
    cam.lookAt(centers[i]);
    cam.updateProjectionMatrix();
    renderer.render(scene, cam);
    thumbnail(i, canvas.toDataURL());
  });
  let isolated = false,
    installed = [],
    building = false;
  const pin = stage.querySelector("#pin");
  function draw() {
    w = stage.clientWidth;
    h = stage.clientHeight;
    if (!w || !h) return;
    const solo = isolated && installed[active];
    const scale =
      zoom *
      (solo
        ? Math.min(w, h) / (sizes[active] * 1.32)
        : Math.min(w / 6.5, h / 6.35) / (spread ? 1.31 : 1));
    cam.left = -(cam.right = w / scale / 2);
    cam.bottom = -(cam.top = h / scale / 2);
    groups.forEach((g, i) => {
      g.visible = solo
        ? i === active
        : !!installed[i] && (i !== 7 || building || active === 7 || spread);
      g.position.set(...(spread && !solo ? shifts[i] : [0, 0, 0]));
    });
    if (installed[3]?.integrated) groups[3].visible = false;
    if (installed[7]?.rad) groups[7].visible = false;
    for (const [i, o] of addons) {
      const [x, y, z] = o.userData.anchor;
      o.position.set(x, y, z + (spread ? 1.12 : 0));
    }
    groups[3].position.x += 1.88 * (groups[3].scale.x - 1);
    const center = solo
      ? centers[active]
          .clone()
          .multiply(groups[active].scale)
          .add(groups[active].position)
      : new T.Vector3(0.1, -0.05, 0);
    cam.position
      .set(
        12 * Math.sin(yaw) * Math.cos(pitch),
        12 * Math.sin(pitch),
        12 * Math.cos(yaw) * Math.cos(pitch),
      )
      .add(center);
    cam.lookAt(center);
    cam.updateProjectionMatrix();
    renderer.render(scene, cam);
    pin.hidden = !!solo || !installed[active] || building;
    const lines = stage.querySelector("svg.lines");
    if (pin.hidden) {
      lines.innerHTML = "";
      return;
    }
    const p = new T.Vector3(...anchors[active])
      .multiply(groups[active].scale)
      .add(groups[active].position)
      .project(cam);
    const x = ((1 + p.x) * w) / 2,
      y = ((1 - p.y) * h) / 2;
    const left = x < w * 0.56;
    const dest = left ? w * 0.06 : w * 0.94;
    const top = Math.max(
      65,
      Math.min(h - 75, y + (y < h / 2 ? -1 : 1) * h * 0.11),
    );
    pin.style.left = dest - (left ? 0 : pin.offsetWidth) + "px";
    pin.style.top = top + "px";
    lines.innerHTML = `<path d="M${dest} ${top} H${(dest + x) * 0.5} L${x} ${y}"/><circle cx="${x}" cy="${y}" r="11"/><circle cx="${x}" cy="${y}" r="4"/>`;
  }
  const observer = new ResizeObserver(() => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(stage.clientWidth, stage.clientHeight);
    draw();
  });
  observer.observe(stage);
  let drag;
  canvas.onpointerdown = (e) => {
    drag = [e.clientX, e.clientY, yaw, pitch];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (drag) {
      yaw = drag[2] - (e.clientX - drag[0]) * 0.009;
      pitch = T.MathUtils.clamp(
        drag[3] + (e.clientY - drag[1]) * 0.009,
        -1.22,
        1.22,
      );
      draw();
    }
  };
  canvas.onpointerup = (e) => {
    if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 5) {
      const rect = canvas.getBoundingClientRect(),
        ray = new T.Raycaster();
      ray.setFromCamera(
        {
          x: (2 * (e.clientX - rect.left)) / rect.width - 1,
          y: 1 - (2 * (e.clientY - rect.top)) / rect.height,
        },
        cam,
      );
      const hit = ray.intersectObjects([
        ...groups.filter((g) => g.visible),
        ...addons.values(),
      ])[0];
      if (hit) {
        let id = hit.object;
        while (id.parent !== scene) id = id.parent;
        choose(
          groups.includes(id)
            ? groups.indexOf(id)
            : [...addons].find(([, obj]) => obj === id)[0],
        );
      }
    }
    drag = null;
  };
  canvas.onpointercancel = () => (drag = null);
  function update(action, index, parts) {
    if (action === "home") {
      yaw = 0.56;
      pitch = 0.29;
      zoom = 1;
    }
    if (action === "plus" || action === "minus")
      zoom = T.MathUtils.clamp(
        zoom * (action === "plus" ? 1.15 : 1 / 1.15),
        0.65,
        2.3,
      );
    if (action === "spread") {
      spread = !spread;
      isolated = false;
    }
    if (action === "solo") {
      isolated = !isolated;
      spread = false;
    }
    if (action === "assembled") {
      isolated = spread = false;
    }
    stage.dataset.mode = isolated ? "solo" : spread ? "spread" : "assembled";
    if (action === "select") {
      building = index < 0;
      active = building ? 0 : index;
      installed = resolve(parts);
      syncHardware();
      fitSupply(installed[5]);
      if (building) isolated = false;
      stage.dataset.mode = isolated ? "solo" : spread ? "spread" : "assembled";
      groups[3].scale.x = (installed[3]?.length || 227.2) / 285;
      groups[1].scale.y = installed[1]?.size === "ATX" ? 1.07 : 1;
      groups[6].scale.x = installed[6]?.size === "mATX" ? 0.94 : 1;
      groups[2].scale.z = installed[2]?.ddr === 4 ? 1.14 : 1;
      groups[7].scale.z = (installed[7]?.height || 158) / 158;
      for (let i of [0, 3, 4])
        for (let obj of groups[i].children)
          if (obj.material.map) {
            const el = obj.material.map.image,
              ctx = el.getContext("2d");
            ctx.clearRect(0, 0, 512, 96);
            ctx.fillText(
              i === 3
                ? installed[3]?.name.includes("Radeon")
                  ? "RADEON"
                  : installed[3]?.name.includes("Arc")
                    ? "INTEL ARC"
                    : "GEFORCE RTX"
                : i === 4
                  ? installed[4]?.name.split(" ")[0] || ""
                  : installed[0]?.socket.startsWith("AM")
                    ? "RYZEN"
                    : "CORE",
              256,
              78,
              502,
            );
            obj.material.map.needsUpdate = true;
          }
    }
    draw();
  }
  return {
    update,
    dispose() {
      observer.disconnect();
      disposeModel(scene);
      renderer.dispose();
      canvas.remove();
    },
  };
}
