import test from "node:test";
import assert from "node:assert/strict";
import { Box3, Raycaster, Vector3 } from "three";
import { models } from "../src/catalog.js";
import { powerSupply, profile } from "../src/psu.js";
import { replica, disposeModel } from "../src/replica.js";

test("each PSU fits the catalog camera and keeps the AC inlet and rocker on the rear face", () => {
  for (const p of models[5]) {
    const unit = powerSupply(p);
    const depth = profile(p).depth;
    const inlet = unit.getObjectByName("AC inlet");
    const button = unit.getObjectByName("Power rocker");
    const point = inlet.getWorldPosition(new Vector3());
    assert.deepEqual(point.toArray(), [-83, 15, depth / 2]);
    assert.deepEqual(button.position.toArray(), [107, 12, depth / 2 + 21]);
    const sockets = unit.getObjectByName("Modular sockets");
    assert.equal(sockets.position.z, -depth / 2);
    const preview = replica(5, p);
    const radius =
      new Box3().setFromObject(preview).getSize(new Vector3()).length() / 2;
    assert.ok(radius > 1 && radius < 4, p.name);
    disposeModel(preview);
    disposeModel(unit);
  }
});

test("the rear grille has open cells and the switch can move independently", () => {
  const p = models[5][0],
    z = profile(p).depth / 2;
  const shell = powerSupply(p, { switchInstalled: false });
  assert.equal(shell.getObjectByName("Power rocker"), undefined);
  shell.updateMatrixWorld(true);
  const hit = (x) =>
    new Raycaster(
      new Vector3(x, -79, z + 70),
      new Vector3(0, 0, -1),
    ).intersectObject(shell, true)[0].point.z;
  // Cast through the center of a hexagon, then at its wall.
  assert.ok(hit(8.66) < z - 4);
  assert.ok(hit(16) > z);
  const top = new Box3().setFromObject(shell.getObjectByName("Intake fan"));
  assert.ok(top.max.y - top.min.y > 40);
  disposeModel(shell);
});
