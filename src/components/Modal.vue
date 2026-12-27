<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import Icon from "./Icon.vue";
const props = defineProps({ title: String });
const emit = defineEmits(["close"]);
const dialog = ref();
onMounted(() => dialog.value.showModal());
onBeforeUnmount(() => dialog.value.close());
watch(
  () => props.title,
  () => (dialog.value.scrollTop = 0),
);
function outside(event) {
  const b = dialog.value.getBoundingClientRect();
  if (
    event.clientX < b.left ||
    event.clientX > b.right ||
    event.clientY < b.top ||
    event.clientY > b.bottom
  )
    emit("close");
}
</script>
<template>
  <Teleport to="body"
    ><dialog
      ref="dialog"
      aria-labelledby="modalTitle"
      @cancel.prevent="emit('close')"
      @click.self="outside"
    >
      <div class="row">
        <h2 id="modalTitle">{{ title }}</h2>
        <button id="close" aria-label="Close" @click="emit('close')">
          <Icon name="X" />
        </button>
      </div>
      <slot /></dialog
  ></Teleport>
</template>
