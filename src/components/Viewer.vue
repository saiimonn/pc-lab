<script setup>
import { computed, onMounted, onBeforeUnmount, ref, watch } from "vue";
import { computer } from "../model.js";
import { build, result } from "../build.js";
import { starter } from "../catalog.js";
import { lessons } from "../data.js";
import { unit } from "../report.js";
import Icon from "./Icon.vue";
const props = defineProps({ page: String, current: Number });
const emit = defineEmits(["select", "thumbnail"]);
const stage = ref(),
  fallback = ref(false),
  big = ref(false);
const measures = computed(() => [
  ["Est. load", unit(result.value.load, "W")],
  ["PSU margin", unit(result.value.spare, "W")],
  ["GPU space", unit(result.value.clearance, "mm")],
  ["Cooler space", unit(result.value.height, "mm")],
]);
let scene;
function update() {
  if (props.page === "assembly") return;
  const building = props.page === "build";
  scene?.update(
    "select",
    building ? -1 : props.current,
    building ? build.parts : starter,
  );
}
function escape(e) {
  if (e.key === "Escape" && !document.querySelector("dialog[open]"))
    big.value = false;
}
onMounted(() => {
  try {
    scene = computer(
      stage.value,
      (i) => emit("select", i),
      (i, url) => emit("thumbnail", i, url),
    );
    update();
    document.fonts?.ready.then(() => scene?.update("redraw"));
  } catch {
    fallback.value = true;
  }
  document.addEventListener("keydown", escape);
});
watch(
  [() => props.page, () => props.current, () => build.parts],
  () => {
    big.value = false;
    update();
  },
  { flush: "post" },
);
onBeforeUnmount(() => {
  document.removeEventListener("keydown", escape);
  scene?.dispose();
  scene = null;
});
</script>
<template>
  <section
    id="stage"
    ref="stage"
    aria-label="3D component viewer"
    data-mode="assembled"
    :class="{ big, fallback }"
  >
    <p v-if="fallback">WebGL is unavailable. Use the parts index below.</p>
    <div id="modes">
      <button id="assembled" @click="scene.update('assembled')">
        Assembled
      </button>
      <button id="explode" @click="scene.update('spread')">Exploded</button>
      <button id="solo" @click="scene.update('solo')">Isolate</button>
    </div>
    <svg class="lines" aria-hidden="true"></svg>
    <button
      id="pin"
      title="Inspect this component"
      @click="scene.update('solo')"
    >
      {{ lessons[current][0] }} ↗
    </button>
    <div class="zoom">
      <button
        v-for="[id, title, icon] in [
          ['plus', 'Zoom in', 'Plus'],
          ['minus', 'Zoom out', 'Minus'],
          ['home', 'Reset camera', 'RotateCcw'],
        ]"
        :key="id"
        :id="id"
        :title="title"
        @click="scene.update(id)"
      >
        <Icon :name="icon" />
      </button>
      <button
        id="full"
        :title="big ? 'Exit expanded view' : 'Expand view'"
        @click="big = !big"
      >
        <Icon :name="big ? 'Minimize' : 'Maximize'" />
      </button>
    </div>
    <div id="caption"><Icon name="Rotate3d" /> Drag to rotate</div>
    <div id="metrics">
      <div v-for="[label, value] in measures" :key="label">
        {{ label }}<b>{{ value }}</b>
      </div>
    </div>
  </section>
</template>
