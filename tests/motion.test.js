import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { placement } from "../src/motion.js";

function fixture(id, mode) {
  const rig = new T.Group(),
    item = new T.Group();
  const socket = new T.Vector3(82, 30, 26);
  rig.scale.setScalar(0.9);
  rig.rotation.set(0.22, -0.3, -0.038);
  rig.position.set(0, 78, 0);
  const camera = new T.OrthographicCamera(-360, 360, 340, -340, 1, 3000);
  const paste = new T.Group(),
    fastener = new T.Group(),
    clip = new T.Group(),
    plunger = new T.Group();
  clip.name = "ramA2";
  plunger.name = "plunger";
  fastener.position.copy(socket);
  rig.add(clip, paste, fastener);
  item.add(plunger);
  const light = new T.PointLight();
  const rotors = [new T.Group()];
  const { frame } = placement({
    step: { id, mode },
    idx: 0,
    rig,
    socket,
    item,
    camera,
    paste,
    fastener,
    light,
    rotors,
    goal: new T.Vector3(),
  });
  return {
    frame,
    rig,
    socket,
    camera,
    item,
    paste,
    plunger,
    fastener,
    clip,
    light,
    rotors,
  };
}
test("the bit tracks a rising or sinking screw during both turns", () => {
  for (const id of ["open", "screws"]) {
    const { frame, rig, item, camera, fastener } = fixture(id, "driver");
    frame(0.28);
    const before = fastener.position.z;
    for (const t of [0.32, 0.47, 0.63, 0.73]) {
      frame(t);
      const bit = item.localToWorld(new T.Vector3(-115, 0, 0));
      const head = rig.localToWorld(
        fastener.position.clone().add(new T.Vector3(0, 0, 3)),
      );
      assert.ok(bit.distanceTo(head) < 0.001);
      assert.ok(camera.zoom > 1);
    }
    const direction = id === "open" ? 1 : -1;
    assert.ok((fastener.position.z - before) * direction > 20);
    assert.ok(fastener.rotation.z * direction > Math.PI * 3);
    frame(1);
    assert.equal(camera.zoom, 1);
    assert.equal(fastener.visible, id !== "open");
  }
});
test("RAM seats edge first, the latch closes, and the camera returns to the workbench", () => {
  const { frame, item, camera, rig, socket, clip } = fixture("ramA2", "place");
  frame(0.4);
  const raised = rig.worldToLocal(item.position.clone());
  assert.equal(clip.position.y, 0);
  frame(1);
  const seated = rig.worldToLocal(item.position.clone());
  const contacts = new T.Vector3(0, -1, 0)
    .applyQuaternion(item.quaternion)
    .applyQuaternion(rig.quaternion.clone().invert());
  assert.ok(contacts.z < -0.99);
  assert.ok(raised.z > seated.z + 50);
  assert.ok(Math.abs(seated.x - socket.x) < 0.001);
  assert.equal(clip.position.y, -7);
  assert.equal(camera.zoom, 1);
  assert.equal(rig.rotation.y, -0.3);
});
test("paste is extruded as the plunger moves and stays when the syringe lifts", () => {
  const { frame, paste, plunger } = fixture("paste", "paste");
  frame(0);
  assert.equal(paste.visible, false);
  frame(0.5);
  assert.ok(paste.visible && paste.scale.x > 0 && paste.scale.x < 1);
  const mid = plunger.position.x;
  frame(1);
  assert.equal(paste.scale.x, 1);
  assert.ok(plunger.position.x < mid);
});
test("power brings up lights and spins the fan after the switch moves", () => {
  const { frame, light, rotors } = fixture("start", "slide");
  frame(0);
  assert.equal(light.intensity, 0);
  frame(0.6);
  assert.ok(light.intensity > 0);
  const mid = rotors[0].rotation.z;
  frame(1);
  assert.ok(Math.abs(rotors[0].rotation.z) > Math.abs(mid));
});

