import { extraNames } from "./extras.js";
export const no = (n) => String(n + 1).padStart(2, "0");
export const names = [
  "Processor",
  "Motherboard",
  "Memory",
  "Graphics card",
  "Storage",
  "Power supply",
  "Case",
  "CPU cooler",
];
names.push(...extraNames);
export const subtitles = [
  "Central processing unit",
  "Main circuit board",
  "Random access memory",
  "Graphics processing unit",
  "Solid-state drive",
  "Power supply unit",
  "Computer chassis",
  "Air cooling",
];
