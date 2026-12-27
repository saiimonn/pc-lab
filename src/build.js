import { computed, reactive, ref, watch } from "vue";
import { starter, models, assess } from "./catalog.js";
import { rates, currencyFor } from "./currency.js";

function normalize(ids) {
  return starter.map((_, i) =>
    i === 7 && ids.length === 7
      ? 0
      : Number.isInteger(ids[i]) && models[i][ids[i]]
        ? ids[i]
        : null,
  );
}
function load() {
  const initial = {
    parts: starter.slice(),
    currency: "PHP",
    prices: {},
    budget: 1200,
    saved: null,
  };
  try {
    const data = JSON.parse(localStorage.getItem("pcLab"));
    if (!Array.isArray(data?.parts)) return initial;
    const saved = data.saved;
    return {
      parts: normalize(data.parts),
      prices: data.prices ?? {},
      budget: data.budget ?? initial.budget,
      currency: Object.hasOwn(rates, data.currency)
        ? data.currency
        : initial.currency,
      saved: Array.isArray(saved?.parts)
        ? { parts: normalize(saved.parts), prices: saved.prices ?? {} }
        : null,
    };
  } catch {
    return initial;
  }
}

export const build = reactive(load());
export const result = computed(() => assess(build.parts, build.prices));
export const fx = computed(() => currencyFor(build.currency));
export const money = (value) => fx.value.money(value);
export const price = (part) => build.prices[part.name] ?? part.price;
export const previous = ref(null);

export function persist() {
  return watch(
    build,
    () => {
      try {
        localStorage.setItem("pcLab", JSON.stringify(build));
      } catch {}
    },
    { immediate: true },
  );
}
const snapshot = () => ({
  parts: build.parts.slice(),
  prices: { ...build.prices },
});
export function saveBuild() {
  build.saved = snapshot();
}
export function replace(parts, prices = build.prices) {
  previous.value = snapshot();
  build.parts = parts.slice();
  build.prices = { ...prices };
}
export function install(index, id) {
  const next = build.parts.slice();
  next[index] = id;
  replace(next);
}
export function undo() {
  if (!previous.value) return;
  Object.assign(build, previous.value);
  previous.value = null;
}
