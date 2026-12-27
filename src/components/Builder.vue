<script setup>
import { ref } from "vue";
import { groups, category } from "../extras.js";
import { names } from "../labels.js";
import { lessons } from "../data.js";
import { starter } from "../catalog.js";
import { rates } from "../currency.js";
import {
  money,
  price,
  build,
  result,
  undo,
  previous,
  saveBuild,
  replace,
} from "../build.js";
import { status } from "../report.js";
import Icon from "./Icon.vue";
import Modal from "./Modal.vue";
import BuildReport from "./BuildReport.vue";
import Prices from "./Prices.vue";

const emit = defineEmits(["select", "assemble"]);
const section = defineModel("section");
const dialog = ref(null);
const currencies = new Intl.DisplayNames(["en"], { type: "currency" });
function save() {
  if (!build.saved) saveBuild();
  dialog.value = "report";
}
function reset(parts) {
  replace(parts);
  dialog.value = null;
}
</script>
<template>
  <article>
    <div class="row">
      <h1>Your build</h1>
      <div class="controls">
        <select
          id="currency"
          aria-label="Currency"
          :title="currencies.of(build.currency)"
          v-model="build.currency"
        >
          <option
            v-for="code in Object.keys(rates)"
            :key="code"
            :value="code"
            :title="currencies.of(code)"
          >
            {{ code }}
          </option>
        </select>
        <button id="reset" class="link" @click="dialog = 'reset'">Reset</button>
      </div>
    </div>
    <div class="row budget">
      <button id="prices" @click="dialog = 'prices'">
        {{ money(result.cost) }} / {{ money(build.budget) }}
        <Icon name="ArrowUpRight" />
      </button>
      <span
        >{{ money(Math.abs(build.budget - result.cost)) }}
        {{ result.cost > build.budget ? "over" : "left" }}</span
      >
    </div>
    <small
      >{{ build.currency }} · Example prices · ECB 24 Dec 2026. Select total to
      edit.</small
    >
    <div class="row verdict">
      <strong>{{ status(result) }}</strong><button
        v-if="previous"
        id="undo"
        class="link"
        @click="undo"
      >
        Undo
      </button>
    </div>
    <p v-for="error in result.errors" :key="error.message" class="warning">
      {{ error.message }}
    </p>
    <div class="groups">
      <button
        v-for="(name, k) in groups"
        :key="k"
        :id="'group' + k"
        :class="{ selected: section === k }"
        @click="section = k"
      >
        {{ name
        }}{{
          k
            ? " · " +
              result.parts.filter((v, j) => v && category(j) === k).length
            : ""
        }}
      </button>
    </div>
    <small
      >{{ section ? "Optional add-ons" : "Core components" }} · Use 3D ↗ in the
      list to inspect a model.</small
    >
    <button
      v-for="(part, i) in result.parts"
      :key="i"
      :id="'pick' + i"
      class="part"
      :class="{
        off: section !== category(i),
        bad: result.errors.some((e) => e.a === i || e.b === i),
      }"
      @click="emit('select', i)"
    >
      <span>{{ lessons[i]?.[0] ?? names[i] }}</span><b>{{
        part?.name || "Choose model"
      }}</b
      ><span>{{ part ? money(price(part)) : "+" }}</span
      ><Icon name="ChevronRight" />
    </button>
    <div class="actions">
      <button id="summary" class="primary" @click="dialog = 'report'">
        {{ build.saved ? "Compare builds" : "Build report"
        }}<Icon name="ArrowUpRight" />
      </button>
      <button id="saveBuild" @click="save">
        {{ build.saved ? "Update saved" : "Save build" }}
      </button>
      <button id="startAssembly" @click="emit('assemble')">Assemble →</button>
    </div>
  </article>
  <Modal v-if="dialog === 'reset'" title="Reset build" @close="dialog = null">
    <button id="starter" class="item" @click="reset(starter)">
      Restore starter build
    </button>
    <button id="empty" class="item" @click="reset(starter.map(() => null))">
      Remove all parts
    </button>
  </Modal>
  <Prices v-if="dialog === 'prices'" @close="dialog = null" />
  <BuildReport v-if="dialog === 'report'" @close="dialog = null" />
</template>
