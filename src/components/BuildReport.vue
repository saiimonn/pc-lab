<script setup>
import { computed } from "vue";
import { assess } from "../catalog.js";
import { names } from "../labels.js";
import { build, result, fx, money, saveBuild, replace } from "../build.js";
import { status, metrics, unit, exportCsv } from "../report.js";
import Modal from "./Modal.vue";
const emit = defineEmits(["close"]);
const old = computed(
  () => build.saved && assess(build.saved.parts, build.saved.prices),
);
const stats = computed(() => metrics(result.value, money));
const rows = computed(() => {
  const prev = old.value && metrics(old.value, money);
  const lines = Object.entries(stats.value).map(([key, value]) => [
    key,
    value,
    prev?.[key],
  ]);
  result.value.parts.forEach((p, i) => {
    const before = old.value?.parts[i],
      empty = i < 8 ? "Missing" : "—";
    if (i < 8 || p || before)
      lines.push([names[i], p?.name ?? empty, before?.name ?? empty]);
  });
  return lines;
});
function restore() {
  replace(build.saved.parts, build.saved.prices);
  emit("close");
}
</script>
<template>
  <Modal
    :title="old ? 'Compare builds' : 'Build report'"
    @close="emit('close')"
  >
    <div class="row actions">
      <button id="snapshot" class="primary" @click="saveBuild">
        {{ old ? "Replace saved build" : "Save for comparison" }}
      </button>
      <button id="restore" v-if="old" @click="restore">Restore saved</button>
      <button
        id="download"
        class="link"
        @click="exportCsv(result, stats, fx, build.currency, build.budget)"
      >
        Export CSV
      </button>
    </div>
    <p>
      {{ status(result) }} · {{ money(Math.abs(build.budget - result.cost)) }}
      {{ build.budget >= result.cost ? "under" : "over" }} budget
    </p>
    <p class="warning" v-for="error in result.errors" :key="error.message">
      {{ error.message }}
    </p>
    <table>
      <thead>
        <tr>
          <th>Measure</th>
          <th v-if="old">Saved</th>
          <th>Current</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="[key, value, before] in rows" :key="key">
          <th scope="row">{{ key }}</th>
          <td v-if="old">{{ before }}</td>
          <td :class="{ changed: old && value !== before }">{{ value }}</td>
        </tr>
      </tbody>
    </table>
    <p class="fine">
      Load estimate = CPU allowance ({{ unit(result.parts[0]?.watts, "W") }}) +
      reference graphics power ({{ unit(result.parts[3]?.watts, "W") }}) + 75 W
      base + {{ result.optionalWatts }} W for add-ons and pumps. CPU allowances
      use AMD package budgets or Intel maximum turbo power. Actual draw depends
      on settings and workload. GPU maker recommendations are separate.
    </p>
    <p class="fine">
      Before buying, verify BIOS support, memory profiles, cooling performance,
      PSU connectors and cable space. A 240 mm radiator is modeled on top except
      in the Q300L, where it reduces front clearance. Check available headers,
      expansion lanes and fan mounts. Model shapes are illustrative.
    </p>
  </Modal>
</template>
