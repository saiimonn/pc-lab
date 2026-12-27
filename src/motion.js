import * as T from "three";

const v = (x, y, z) => new T.Vector3(x, y, z);
const X = v(1, 0, 0),
  Y = v(0, 1, 0),
  Z = v(0, 0, 1);
const { smoothstep, lerp } = T.MathUtils;
const turn = (axis, angle) => new T.Quaternion().setFromAxisAngle(axis, angle);
const TAU = Math.PI * 2;

// Socket-relative positions keep the hand, tip and fastener together even when
// the user has rotated the bench. Camera moves never affect hit testing.
export function placement({
  step,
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
}) {
  const { id, mode } = step;
  const driver = mode === "driver",
    compound = mode === "paste",
    opening = id === "open";
  const ram = id.startsWith("ram"),
    ssd = id.startsWith("ssd"),
    fan = id.startsWith("fanFit");
  const plug =
    mode === "plug" ||
    id === "input" ||
    id === "os" ||
    (id === "mains" && !idx);
  const power = id === "start" || id === "desktop";
  const remove = id === "panel" || id === "film" || (id === "slots" && !idx);
  const latch = mode === "slide" && !remove && !plug;
  const start = item.position.clone(),
    angle = item.quaternion.clone(),
    size = item.scale.clone();
  const pivot = socket.clone();
  const local = (x = 0, y = 0, z = 0) =>
    rig.localToWorld(pivot.clone().add(v(x, y, z)));
  const oriented = (rotation) => rig.quaternion.clone().multiply(rotation);
  const initial = rig.rotation.clone();
  const scale = rig.scale.x;
  const approach = new T.Quaternion();
  const fitted = v(1, 1, 1).multiplyScalar(scale);
  // The dock uses enlarged models for small parts. Match the installed geometry.
  const dims = {
    cpu: [1.72, 1.76, 1.17],
    mount: [1, 1, 1],
    gpu: [1, 0.86, 1.06],
    psu: [1, 0.87, 1.36],
    bracket: [0.8, 0.58, 0.75],
    shield: [0.66, 0.78, 1.6],
    posts: [0.27, 0.27, 0.25],
    sink: [0.65, 0.9, 1.3],
    brace: [0.46, 0.54, 0.8],
    refit: [1, 1, 1],
    frame: [2.05, 2.05, 1],
    ties: [0.35, 0.13, 0.75],
    rad: [0.91, 0.9, 1],
  };
  if (ram) {
    approach.multiply(turn(Y, Math.PI / 2)).multiply(turn(Z, Math.PI / 2));
    fitted.set(0.515, 0.56, 0.62).multiplyScalar(scale);
  } else if (ssd) fitted.set(0.81, 0.52, 0.18).multiplyScalar(scale);
  else if (fan) fitted.setScalar(scale * 2.095);
  else if (dims[id]) fitted.fromArray(dims[id]).multiplyScalar(scale);
  else if (latch) fitted.copy(size);
  if (["bracket", "shield", "brace"].includes(id))
    approach.multiply(turn(Z, Math.PI / 2));
  if (id === "gpu") approach.multiply(turn(X, Math.PI / 2));
  if (id === "os" || id === "input") approach.multiply(turn(Y, -Math.PI / 2));
  const depth = {
    cpu: 5,
    mount: -42,
    refit: -11,
    psu: -10,
    sink: 26,
    posts: -3,
    shield: -15,
    gpu: 20,
    bracket: 0,
    frame: 0,
  };
  if (plug && id !== "input" && id !== "os")
    approach.multiply(turn(Y, -Math.PI));
  const z = ram
    ? 15
    : ssd
      ? -4
      : fan
        ? -42
        : plug
          ? id === "input" || id === "os"
            ? 76
            : 19
          : (depth[id] ?? 12);
  const reach = ram
    ? 65
    : ssd
      ? 22
      : plug
        ? 76
        : id === "mount" || id === "gpu"
          ? 120
          : 67;
  const duration = power
    ? 1450
    : driver
      ? 1190
      : compound
        ? 970
        : remove
          ? 460
          : latch
            ? 480
            : plug
              ? 675
              : ram || ssd || id === "mount" || id === "gpu"
                ? 860
                : 690;
  const plunger = item.getObjectByName("plunger");
  const clip = ram ? rig.getObjectByName(id) : null;
  const clipY = clip?.position.y;
  const swing = initial.y < 0 ? -1 : 1;
  const close = driver
    ? 1.02
    : compound
      ? 0.79
      : ram || ssd
        ? 0.6
        : plug
          ? 0.39
          : power
            ? 0.12
            : remove
              ? 0.04
              : 0.23;
  const focus = local();
  // Leave room on the handle side during the close-up.
  const framing = focus.clone();
  if (driver || compound) framing.x += swing * 62;
  const rims = [];
  if (power)
    rig.traverse((o) => {
      if (o.name === "rim") rims.push(o);
    });
  const baseYaw = initial.y,
    basePitch = initial.x;
  const lean = (Math.abs(baseYaw) < 0.67 ? swing * 0.68 : baseYaw) - baseYaw;
  const closeUp = driver || compound;
  function frame(t) {
    const enter = smoothstep(t, 0, 0.27);
    const press = smoothstep(t, 0.29, 0.72);
    const retract = smoothstep(t, 0.75, 0.9);
    const withdraw = smoothstep(t, 0.835, 1);
    const focusAmount = smoothstep(t, 0, 0.31) * (1 - smoothstep(t, 0.73, 1));
    if (
      closeUp ||
      plug ||
      ram ||
      ssd ||
      id === "mount" ||
      id === "gpu" ||
      id === "cpu"
    ) {
      rig.rotation.y = baseYaw + lean * focusAmount;
      rig.rotation.x = lerp(
        basePitch,
        basePitch < 0 ? -0.34 : 0.34,
        focusAmount,
      );
      rig.updateMatrixWorld();
    }
    camera.zoom = 1 + close * focusAmount;
    const shift = (1 - 1 / camera.zoom) * 1.35;
    camera.position.x = framing.x * shift;
    camera.position.y = framing.y * shift;
    camera.updateProjectionMatrix();
    if (driver || compound) {
      const twist =
        (smoothstep(t, 0.235, 0.45) + smoothstep(t, 0.485, 0.735)) * 0.925;
      const turns = driver ? (opening ? 1 : -1) * TAU * twist : 0;
      const rise = driver
        ? (opening ? twist / 1.85 : 1 - twist / 1.85) * 29
        : 0;
      const extraction = opening ? retract * 110 : 0;
      if (fastener) {
        fastener.visible = opening ? withdraw < 1 : t > 0.04;
        fastener.rotation.z = turns;
        fastener.position.z =
          socket.z + 4 + rise + extraction + (opening ? 0 : 50 * (1 - enter));
      }
      if (paste) {
        const amount = Math.sqrt(press);
        paste.visible = amount > 0;
        paste.scale.set(amount, amount, amount);
        if (plunger) plunger.position.x = -23 * press;
      }
      const tilt = compound ? 0.26 * swing : 0;
      const align = oriented(turn(Y, -Math.PI / 2 + tilt));
      // Roll around the shaft, then locate the handle from its bit, never the reverse.
      const q = angle.clone().slerp(align, enter);
      q.multiply(turn(X, turns));
      const tip = local(
        0,
        0,
        (driver ? 7 + rise : 2 + 8 * press) + retract * 110,
      );
      const origin = start.clone().add(v(-115, 0, 0).applyQuaternion(angle));
      origin.lerp(tip, enter);
      item.position.copy(origin).add(v(115, 0, 0).applyQuaternion(q));
      item.quaternion.copy(q);
      const rest = v(0, -245, 430);
      item.position.lerp(rest, withdraw);
      item.quaternion.slerp(
        new T.Quaternion().setFromEuler(new T.Euler(0.23, -0.26, -0.36)),
        withdraw,
      );
      if (fastener && opening) {
        const bit = item.position
          .clone()
          .add(v(-115, 0, 0).applyQuaternion(item.quaternion));
        rig.worldToLocal(bit);
        fastener.position.lerp(bit, withdraw);
        fastener.scale.setScalar(1 - withdraw);
      }
    } else if (remove) {
      item.position.lerpVectors(start, goal, enter);
      item.position.x += 135 * press;
      item.position.y -= 190 * press;
      item.rotation.z = lerp(initial.z, -0.2, press);
    } else if (latch) {
      // Hinge and switch travel is already constrained while dragging.
      if (power) {
        const tap = smoothstep(t, 0, 0.14) - smoothstep(t, 0.14, 0.29);
        item.position.copy(start).addScaledVector(Z, -tap * 9);
        const on = smoothstep(t, 0.13, 0.27);
        light.intensity = on * 19000;
        rims.forEach((r) => (r.material.emissiveIntensity = on * 1.4));
        rotors.forEach(
          (rotor, i) =>
            (rotor.rotation.z =
              (i % 2 ? 1 : -1) *
              TAU *
              4.4 *
              (t - 0.12) *
              smoothstep(t, 0.12, 0.58)),
        );
      } else {
        item.position
          .copy(start)
          .addScaledVector(Z, -3 * Math.sin(t * Math.PI));
      }
    } else {
      const align = smoothstep(t, 0, 0.35);
      const seat = smoothstep(t, 0.33, 0.8);
      const snap = plug || ram || id === "gpu";
      const click = snap ? Math.sin(Math.PI * smoothstep(t, 0.76, 0.93)) : 0;
      const inset = seat * reach + click * 2.8;
      let target = local(0, 0, z + reach - inset);
      const end = oriented(approach);
      if (ssd) {
        // Insert the connector at an angle before lowering the free end.
        const pitch = ((1 - smoothstep(t, 0.54, 0.87)) * Math.PI) / 6;
        const slide = smoothstep(t, 0.32, 0.54);
        end.multiply(turn(Y, pitch));
        target = local(
          70 - 70 * Math.cos(pitch) - 24 * (1 - slide),
          0,
          z + 70 * Math.sin(pitch) + 5 * (1 - slide),
        );
      }
      if (id === "posts") end.multiply(turn(Z, -TAU * press));
      if (id === "mount") target.addScaledVector(X, -12 * (1 - seat));
      item.position.lerpVectors(start, target, align);
      item.quaternion.slerpQuaternions(angle, end, align);
      item.scale.lerpVectors(size, fitted, align);
      if (clip) clip.position.y = clipY - 7 * smoothstep(t, 0.72, 0.87);
    }
  }

  return { duration, frame };
}
