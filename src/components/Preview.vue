<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { preview } from "../replica.js";
const props = defineProps({ index: Number, part: Object });
const host = ref(),
  unavailable = ref(false);
let release;
onMounted(() => {
  try {
    release = preview(host.value, props.index, props.part);
  } catch {
    unavailable.value = true;
  }
});
onBeforeUnmount(() => release?.());
</script>
<template>
  <div ref="host" id="replica">
    <span v-if="unavailable">3D preview requires WebGL 2.</span>
  </div>
</template>
