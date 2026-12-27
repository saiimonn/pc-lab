<script setup>
import { computed, reactive, ref, watch, nextTick } from "vue";
import { phases, procedure } from "../procedure.js";
import { progressFor } from "../assembly.js";
import { resolve } from "../catalog.js";
import { no } from "../labels.js";
import Modal from "./Modal.vue";
import WorkbenchCanvas from "./WorkbenchCanvas.vue";

const props = defineProps({
  config: Array,
  sample: Boolean,
  advisories: Array,
});
const emit = defineEmits(["builder", "manual"]);
const view = { pitch: 0.22, yaw: -0.3 };
const parts = resolve(props.config);
const progress = progressFor(props.config, parts);
const state = reactive(progress.state);
const steps = computed(() => procedure(parts, state.factory));
const step = computed(() => steps.value[state.pos]);
const completed = computed(
  () => new Set(steps.value.slice(0, state.pos).map((s) => s.id)),
);
const timeline = computed(() =>
  phases.map((name, i) => ({
    name,
    first: steps.value.findIndex((s) => s.phase === i),
    last: steps.value.findLastIndex((s) => s.phase === i),
  })),
);
const item = computed(() =>
  step.value.id === "input"
    ? [parts[24]?.name, parts[25]?.name].filter(Boolean).join(" · ")
    : parts[step.value.index]?.name,
);
const prompt = computed(() => {
  const s = step.value;
  if (s.mode === "driver") return "Drag the screwdriver to the marked screw.";
  if (s.mode === "paste") return "Drag the syringe to the marked spot.";
  if (s.mode === "plug") return "Drag the connector to the marked port.";
  if (s.mode === "slide" && !(s.id === "mains" && !state.hits.length))
    return "Slide the highlighted piece to the ring.";
  return `Drag the ${s.tool.toLowerCase()} to the ring.`;
});
const canvas = ref(),
  copy = ref(),
  finish = ref(),
  feedback = ref(""),
  dialog = ref(null),
  replay = ref(0),
  reveal = ref(false);
const sceneKey = computed(() =>
  [state.pos, state.hits.length, state.factory].join("-"),
);
watch(
  state,
  () => {
    try {
      localStorage.setItem(progress.key, JSON.stringify(state));
    } catch {}
  },
  { immediate: true },
);
watch(sceneKey, () => (feedback.value = ""));
function drop(i, keyboard) {
  state.hits.push(i);
  if (state.hits.length === step.value.targets.length) {
    state.pos++;
    state.hits = [];
    reveal.value = true;
  }
  if (keyboard)
    nextTick(() => {
      if (step.value) canvas.value?.focus();
      else finish.value?.focus({ preventScroll: true });
    });
}
function undo() {
  reveal.value = false;
  if (state.hits.length) state.hits.pop();
  else if (state.pos > 0) {
    state.pos--;
    state.hits = step.value.targets.slice(0, -1).map((_, i) => i);
  }
}
function rewind(n) {
  if (n >= state.pos) {
    dialog.value = null;
    return;
  }
  replay.value = n;
  dialog.value = "replay";
}
function jump(pos) {
  dialog.value = null;
  reveal.value = false;
  Object.assign(state, {
    pos,
    hits: [],
    factory:
      pos <= steps.value.findIndex((s) => s.id === "film")
        ? false
        : state.factory,
  });
  nextTick(() => {
    if (innerWidth <= 800)
      copy.value?.parentElement.scrollIntoView?.({ block: "start" });
    else if (copy.value) copy.value.scrollTop = 0;
  });
}
</script>
<template>
  <section ref="copy" class="workCopy" :class="{ reveal }">
    <div class="benchHead">
      <button id="contents" @click="dialog = 'steps'">
        {{ sample ? "Starter PC" : "Steps" }} · {{ state.pos }} /
        {{ steps.length }} ☰
      </button>
      <div>
        <button id="manual" @click="emit('manual')">Manual ↗</button
        ><button id="restart" @click="dialog = 'restart'">Restart</button>
      </div>
    </div>
    <div class="meter">
      <b :style="{ width: (100 * state.pos) / steps.length + '%' }"></b>
    </div>
    <div class="workText" :key="state.pos" v-if="step">
      <div class="kicker">
        <b></b>{{ phases[step.phase] }} / Step {{ no(state.pos) }}
      </div>
      <h1>{{ step.title }}</h1>
      <strong v-if="item" class="benchItem">{{ item }}</strong>
      <p>{{ step.text }}</p>
      <small v-if="step.id === 'open' && !sample && advisories.length">{{
        advisories.join(" ")
      }}</small>
      <div class="toolRow">
        <span id="message" role="status" :class="{ alert: feedback }"
          >{{ feedback || prompt }}
          <b v-if="!feedback">{{
            step.targets[state.hits.length]?.[2]
          }}</b></span
        >
      </div>
      <div v-if="step.id === 'film'" class="pasteOptions">
        <strong>Practice surface</strong>
        <label
          ><input
            type="radio"
            name="surface"
            id="clean"
            v-model="state.factory"
            :value="false"
          />
          Clean surfaces · apply fresh paste</label
        >
        <label
          ><input
            type="radio"
            name="surface"
            id="coated"
            v-model="state.factory"
            :value="true"
          />
          Factory paste · skip application</label
        >
        <small>{{
          /redux|Kraken/.test(parts[7].name)
            ? "This cooler normally ships with paste. Choose clean surfaces to practice a reinstallation."
            : "Inspect the base and use the path that matches your cooler."
        }}</small>
      </div>
      <div class="workActions">
        <button
          id="undoAction"
          @click="undo"
          :disabled="!state.pos && !state.hits.length"
        >
          ↶ Undo</button
        ><small>Drag empty space to rotate</small>
      </div>
    </div>
    <div v-else class="workText">
      <div class="kicker"><b></b>POST passed · simulation</div>
      <h1>Ready to run</h1>
      <p>
        {{ parts[0].name }} · {{ parts[2].gb }} GB RAM · {{ parts[3].name }}
      </p>
      <p>
        All {{ steps.length }} steps completed. After installing the OS on a
        real PC, install official drivers and updates, then check temperatures
        and stability.
      </p>
      <div class="actions">
        <button
          ref="finish"
          id="returnBuild"
          class="primary"
          @click="emit('builder')"
        >
          {{ sample ? "Back to my build →" : "View build →" }}</button><button
          id="again"
          @click="dialog = 'restart'"
        >
          Practice again
        </button>
      </div>
    </div>
  </section>
  <div class="bench">
    <div v-if="step" class="benchLabel">
      {{ step.tool }}
      <span>Move {{ state.hits.length + 1 }} / {{ step.targets.length }}</span>
    </div>
    <WorkbenchCanvas
      ref="canvas"
      :key="sceneKey"
      :step="step"
      :parts="parts"
      :hits="state.hits"
      :completed="completed"
      :view="view"
      @drop="drop"
      @feedback="feedback = $event"
    />
    <small v-if="step">Practice layout · Follow your hardware manuals</small>
  </div>
  <div class="timeline">
    <button
      v-for="({ name, first, last }, i) in timeline"
      :key="name"
      :id="'phase' + i"
      :class="{ active: step?.phase === i, passed: state.pos > last }"
      :disabled="first > state.pos || first < 0"
      @click="rewind(first)"
    >
      <span>{{ state.pos > last ? "✓" : no(i) }}</span>{{ name }}
    </button>
  </div>
  <Modal
    v-if="dialog === 'steps'"
    title="Assembly steps"
    @close="dialog = null"
  >
    <button
      v-for="(entry, i) in steps"
      :key="entry.id"
      :id="'goStep' + i"
      class="item"
      :disabled="i > state.pos"
      @click="rewind(i)"
    >
      {{ no(i) }} / {{ entry.title }} {{ i < state.pos ? "✓" : "" }}
    </button>
  </Modal>
  <Modal
    v-if="dialog === 'replay'"
    title="Replay from here?"
    @close="dialog = null"
  >
    <p>
      This rewinds the simulation to step {{ replay + 1 }}. Later steps will
      need to be done again.
    </p>
    <button id="confirmReplay" class="primary" @click="jump(replay)">
      Replay
    </button>
  </Modal>
  <Modal
    v-if="dialog === 'restart'"
    title="Restart assembly?"
    @close="dialog = null"
  >
    <p>
      Clear practice progress for this configuration? Your parts list and prices
      stay unchanged.
    </p>
    <button id="confirmRestart" class="primary" @click="jump(0)">
      Restart from step 1
    </button>
  </Modal>
</template>
