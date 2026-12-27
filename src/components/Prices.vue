<script setup>
import { build, fx, result, price } from "../build.js";
import Modal from "./Modal.vue";

const emit = defineEmits(["close"]);
const items = result.value.parts
  .map((p, i) => ({ p, i }))
  .filter(
    ({ p, i }) =>
      p && result.value.parts.findIndex((v) => v?.name === p.name) === i,
  );
function apply(event) {
  const fields = event.target.elements;
  const budget = fields.budget.valueAsNumber;
  if (budget !== fx.value.local(build.budget))
    build.budget = fx.value.usd(budget);
  for (const { p, i } of items) {
    const value = fields["cost" + i].valueAsNumber;
    if (value !== fx.value.local(price(p)))
      build.prices[p.name] = fx.value.usd(value);
  }
  emit("close");
}
</script>
<template>
  <Modal title="Budget &amp; prices" @close="emit('close')">
    <p>
      Enter store quotes in {{ build.currency }}. ECB rates from 24 Dec 2026.
      Defaults are examples, excluding shipping, tax and software. Edits follow
      each model.
    </p>
    <form @submit.prevent="apply">
      <label class="item"
        >Budget
        <input
          id="budget"
          type="number"
          min="0"
          max="999999999999"
          step=".01"
          required
          :value="fx.local(build.budget)"
      /></label>
      <label v-for="{ p, i } in items" :key="p.name" class="item"
        >{{ p.name
        }}<input
          :id="'cost' + i"
          type="number"
          min="0"
          max="999999999999"
          step=".01"
          required
          :value="fx.local(price(p))"
      /></label>
      <button class="primary">Apply prices</button>
    </form>
  </Modal>
</template>
