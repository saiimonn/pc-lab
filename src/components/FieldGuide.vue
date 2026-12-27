<script setup>
import { computed } from "vue";
import { lessons } from "../data.js";
import { no, names, subtitles } from "../labels.js";
import Icon from "./Icon.vue";
const props = defineProps({ current: Number });
const emit = defineEmits(["select", "navigate"]);
const lesson = computed(() => lessons[props.current]);
</script>
<template>
  <article>
    <div class="kicker"><b></b> Lesson {{ no(current) }} / 08</div>
    <h1 :class="'n' + current">{{ names[current] }}</h1>
    <div class="sub">{{ subtitles[current] }}</div>
    <p class="lead">{{ lesson[2] }}</p>
    <div class="gloss">
      <div v-for="[head, body] in lesson[3]" :key="head">
        <strong>{{ head }}</strong><span>{{ body }}</span>
      </div>
    </div>
    <div class="actions">
      <button
        class="primary"
        id="next"
        @click="
          current === 7
            ? emit('navigate', 'build')
            : emit('select', current + 1)
        "
      >
        {{ current === 7 ? "Build a PC" : "Next lesson"
        }}<Icon name="ArrowRight" />
      </button>
      <button id="practicePart" @click="emit('navigate', 'assembly')">
        Assembly <Icon name="ArrowUpRight" />
      </button>
    </div>
  </article>
</template>
