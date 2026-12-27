<script setup>
import { links } from "../assembly.js";
import Modal from "./Modal.vue";
const emit = defineEmits(["close"]);
</script>
<template>
  <Modal title="Assembly manual" @close="emit('close')">
    <p>
      Drag the marked 3D model onto the orange ring. Each successful drop saves
      your work and advances automatically. Drag elsewhere to turn the view.
      Undo reverses one move.
    </p>
    <p>
      Keyboard users can Tab to the model, move it with arrow keys, then press
      Enter to release. Hold Shift for finer control. Escape returns the model.
    </p>
    <p>
      Use the exact manuals for a real build. Mounts, sockets, pin locations,
      cables, paste and screw counts differ. Switch off and unplug before
      working inside the case. Never open a PSU.
    </p>
    <a
      v-for="[name, url] in links"
      :key="url"
      class="item"
      :href="url"
      target="_blank"
      rel="noopener noreferrer"
      >{{ name }} ↗</a
    >
  </Modal>
</template>
