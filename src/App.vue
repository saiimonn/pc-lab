<script setup>
import {
  computed,
  ref,
  onMounted,
  onBeforeUnmount,
  watchEffect,
  nextTick,
} from "vue";
import { category } from "./extras.js";
import { lessons } from "./data.js";
import { build, persist } from "./build.js";
import { names, no } from "./labels.js";
import Icon from "./components/Icon.vue";
import Modal from "./components/Modal.vue";
import Viewer from "./components/Viewer.vue";
import FieldGuide from "./components/FieldGuide.vue";
import Builder from "./components/Builder.vue";
import PartPicker from "./components/PartPicker.vue";
import AssemblyManual from "./components/AssemblyManual.vue";
import Assembly from "./components/Assembly.vue";

persist();
const routes = {
  learn: "Field guide",
  build: "PC builder",
  assembly: "Assembly",
};
const route = () =>
  Object.hasOwn(routes, location.hash.slice(1))
    ? location.hash.slice(1)
    : "learn";
const page = ref(route()),
  current = ref(0),
  section = ref(0),
  dialog = ref(null),
  slot = ref(0);
const thumbnails = ref([]);
const building = computed(() => page.value === "build");
watchEffect(() => {
  document.body.classList.toggle("building", building.value);
  document.body.classList.toggle("assembling", page.value === "assembly");
});
function sync() {
  if (page.value === route()) return;
  dialog.value = null;
  page.value = route();
}
function navigate(name) {
  dialog.value = null;
  if (location.hash !== "#" + name) location.hash = name;
  page.value = name;
}
onMounted(() => {
  window.addEventListener("hashchange", sync);
});
onBeforeUnmount(() => {
  window.removeEventListener("hashchange", sync);
});
function chooseLesson(i) {
  navigate("learn");
  current.value = i;
  if (innerWidth <= 800)
    nextTick(() => {
      document
        .getElementById("tag" + i)
        ?.scrollIntoView?.({ inline: "center", block: "nearest" });
      window.scrollTo?.(0, 0);
    });
}
function select(i) {
  if (!building.value) return chooseLesson(i);
  section.value = category(i);
  slot.value = i;
  dialog.value = "picker";
}
</script>
<template>
  <header>
    <div class="wordmark">
      <svg width="43" height="36" viewBox="0 0 43 36" fill="currentColor">
        <path
          d="M0 34 11 2h9L9 34zm12 0L23 2h9L21 34zm12 0L35 2h8L32 34z"
        /></svg
      >PC LAB
    </div>
    <nav>
      <button
        v-for="(label, id) in routes"
        :key="id"
        :id="id"
        :class="{ on: page === id }"
        :aria-current="page === id ? 'page' : null"
        @click="navigate(id)"
      >
        {{ label }}
      </button>
    </nav>
    <div class="tools">
      <button id="progress" @click="dialog = 'index'">
        <span>Index ☰</span></button
      ><button id="help" aria-label="How it works" @click="dialog = 'help'">
        ?
      </button>
    </div>
  </header>
  <main>
    <aside>
      <Builder
        v-if="building"
        v-model:section="section"
        @select="select"
        @assemble="navigate('assembly')"
      />
      <FieldGuide
        v-else-if="page === 'learn'"
        :current="current"
        @select="chooseLesson"
        @navigate="navigate"
      />
    </aside>
    <Viewer
      :page="page"
      :current="current"
      @select="select"
      @thumbnail="(i, url) => (thumbnails[i] = url)"
    />
  </main>
  <div id="tags" role="group" aria-label="Parts index">
    <button
      v-for="([name], i) in lessons"
      :key="i"
      :id="'tag' + i"
      :class="{
        active: !building && current === i,
        missing: building && build.parts[i] == null,
      }"
      @click="select(i)"
    >
      <span>{{ building && build.parts[i] == null ? "+" : no(i) }}</span><img
        :id="'thumb' + i"
        :src="thumbnails[i]"
        alt=""
      /><b>{{ name }}</b>
    </button>
  </div>
  <AssemblyManual
    v-if="dialog === 'help' && page === 'assembly'"
    @close="dialog = null"
  />
  <Assembly
    @manual="dialog = 'help'"
    v-if="page === 'assembly'"
    @builder="navigate('build')"
  />
  <PartPicker v-if="dialog === 'picker'" :index="slot" @close="dialog = null" />
  <Modal v-if="dialog === 'index'" title="Field guide" @close="dialog = null">
    <button
      v-for="(name, i) in names.slice(0, 8)"
      :key="i"
      :id="'lesson' + i"
      class="item"
      @click="chooseLesson(i)"
    >
      {{ no(i) }} / {{ name }}<Icon name="ArrowUpRight" />
    </button>
  </Modal>
  <Modal
    v-if="dialog === 'help' && page !== 'assembly'"
    title="Using PC Lab"
    @close="dialog = null"
  >
    <p>
      Pick a part below or click it in the tower. Drag to rotate. Isolate pulls
      one component out for a closer look. The cooler is hidden during most
      lessons so the CPU is visible.
    </p>
    <p>
      Open PC builder at any time to swap parts, set a budget and save a build
      for comparison. Your work stays in this browser.
    </p>
    <p>
      The report explains power estimates and fit checks. Choose Assembly to
      practice installing your parts. Always check the exact manufacturer
      specifications before ordering.
    </p>
  </Modal>
</template>
