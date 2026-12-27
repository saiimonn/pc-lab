<script setup>
import { computed, ref } from "vue";
import { build, result, install, money, price } from "../build.js";
import { models, assess, spec } from "../catalog.js";
import { names } from "../labels.js";
import Modal from "./Modal.vue";
import Preview from "./Preview.vue";

const props = defineProps({ index: Number });
const emit = defineEmits(["close"]);
const search = ref(""),
  fits = ref(false),
  sort = ref("default"),
  selected = ref(null);
const options = computed(() =>
  models[props.index].map((p, n) => {
    const trial = build.parts.slice();
    trial[props.index] = n;
    const projected = assess(trial, build.prices);
    return {
      p,
      n,
      projected,
      details: spec[props.index](p),
      delta: projected.cost - result.value.cost,
      warnings: projected.errors.filter(
        (e) => e.a === props.index || e.b === props.index,
      ),
    };
  }),
);
const choices = computed(() => {
  const text = search.value.trim().toLowerCase();
  const list = options.value.filter(
    (x) =>
      (!fits.value || !x.warnings.length) &&
      (x.p.name + " " + x.details).toLowerCase().includes(text),
  );
  if (sort.value !== "default")
    list.sort(
      (a, b) => (price(a.p) - price(b.p)) * (sort.value === "low" ? 1 : -1),
    );
  return list;
});
function choose(n) {
  install(props.index, n);
  emit("close");
}
</script>
<template>
  <Modal :title="selected?.p.name ?? names[index]" @close="emit('close')">
    <template v-if="selected">
      <Preview :index="index" :part="selected.p" />
      <small>Drag to rotate · illustrative 3D model</small>
      <p>{{ selected.details }}</p>
      <small
        >Build total {{ money(selected.projected.cost)
        }}{{
          selected.projected.cost > build.budget ? " · over budget" : ""
        }}</small
      >
      <p
        class="warning"
        v-for="error in selected.warnings"
        :key="error.message"
      >
        {{ error.message }}
      </p>
      <div class="actions">
        <button class="primary" id="install" @click="choose(selected.n)">
          Use for {{ money(price(selected.p)) }}</button
        ><button id="back" @click="selected = null">Back to list</button>
      </div>
    </template>
    <template v-else>
      <input
        id="search"
        type="search"
        placeholder="Search models or specs"
        aria-label="Search models or specs"
        v-model="search"
      />
      <div class="row filter">
        <label
          ><input id="fits" type="checkbox" v-model="fits" /> Hide new
          conflicts</label
        >
        <select id="sort" aria-label="Sort models" v-model="sort">
          <option value="default">Catalog order</option>
          <option value="low">Lowest price</option>
          <option value="high">Highest price</option>
        </select>
      </div>
      <div id="options">
        <div class="option" v-for="option in choices" :key="option.n">
          <button
            :id="'model' + option.n"
            class="item"
            :class="{ picked: build.parts[index] === option.n }"
            @click="choose(option.n)"
          >
            <div>
              {{ build.parts[index] === option.n ? "✓ " : "" }}{{ option.p.name
              }}<small>{{ option.details }}</small>
              <small
                >Build {{ money(option.projected.cost) }}
                {{
                  option.delta
                    ? "(" +
                      (option.delta > 0 ? "+" : "") +
                      money(option.delta) +
                      ")"
                    : ""
                }}{{
                  option.projected.load
                    ? " · ~" + option.projected.load + " W"
                    : ""
                }}{{
                  option.projected.cost > build.budget ? " · over budget" : ""
                }}</small
              >
              <p
                v-for="error in option.warnings"
                :key="error.message"
                class="warning"
              >
                {{ error.message }}
              </p>
            </div>
            <b>{{ money(price(option.p)) }}</b>
          </button>
          <button
            :id="'inspect' + option.n"
            class="inspect"
            :aria-label="'Preview ' + option.p.name + ' in 3D'"
            @click="selected = option"
          >
            3D ↗
          </button>
        </div>
        <p v-if="!choices.length">
          No matching models. Try a different search or clear the filter.
        </p>
      </div>
      <button
        id="remove"
        v-if="build.parts[index] != null"
        class="link"
        @click="choose(null)"
      >
        Remove part
      </button>
    </template>
  </Modal>
</template>
