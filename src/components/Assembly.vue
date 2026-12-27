<script setup>
import { ref } from "vue";
import { starter } from "../catalog.js";
import { build, result } from "../build.js";
import Practice from "./Practice.vue";

const emit = defineEmits(["builder", "manual"]);
const sample = ref(false);
const advisories = result.value.errors
  .filter((e) => e.advisory)
  .map((e) => e.message);
const problems = result.value.errors
  .filter((e) => !e.advisory)
  .map((e) => e.message);
if (result.value.count < 8)
  problems.unshift(
    "Choose all eight core components, including a graphics option.",
  );
</script>
<template>
  <section id="workshop" aria-label="Assembly workbench">
    <div v-if="problems.length && !sample" class="blocker">
      <div class="kicker"><b></b>Assembly check</div>
      <h1>Check your parts</h1>
      <p>{{ problems.join(" ") }}</p>
      <div class="actions">
        <button id="fixBuild" class="primary" @click="emit('builder')">
          Edit build →</button
        ><button id="practice" @click="sample = true">Use starter PC</button>
      </div>
      <small>Practice leaves your selected parts and prices unchanged.</small>
    </div>
    <Practice
      v-else
      :config="sample ? starter : build.parts"
      :sample="sample"
      :advisories="advisories"
      @manual="emit('manual')"
      @builder="emit('builder')"
    />
  </section>
</template>
