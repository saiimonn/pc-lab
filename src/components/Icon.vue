<script setup>
import {
  ArrowRight,
  Plus,
  Minus,
  RotateCcw,
  Maximize,
  Minimize,
  Rotate3d,
  X,
  ArrowUpRight,
  ChevronRight,
} from "lucide";
const icons = {
  ArrowRight,
  Plus,
  Minus,
  RotateCcw,
  Maximize,
  Minimize,
  Rotate3d,
  X,
  ArrowUpRight,
  ChevronRight,
};

defineProps({ name: String });
</script>
<template>
  <svg
    viewBox="0 0 24 24"
    width="19"
    height="19"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    aria-hidden="true"
  >
    <component
      v-for="([tag, attrs], index) in icons[name]"
      :key="index"
      :is="tag"
      v-bind="attrs"
    />
  </svg>
</template>
