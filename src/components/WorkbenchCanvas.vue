<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
import { workbench } from "../workbench.js";

const props = defineProps({
  step: Object,
  parts: Array,
  completed: Set,
  hits: Array,
  view: Object,
});
const emit = defineEmits(["drop", "feedback"]);
const host = ref();
let release;
onMounted(() => {
  release = workbench(
    host.value,
    props.step,
    props.parts,
    (id) => props.completed.has(id),
    props.hits,
    (i, keyboard) => emit("drop", i, keyboard),
    (text) => emit("feedback", text),
    props.view,
  );
});
onBeforeUnmount(() => release?.());
defineExpose({
  focus: () =>
    host.value.querySelector(".grab")?.focus({ preventScroll: true }),
});
</script>
<template><div id="drawing" ref="host"></div></template>
