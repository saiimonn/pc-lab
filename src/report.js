import { category } from "./extras.js";
import { spec } from "./catalog.js";
import { names } from "./labels.js";
export const status = (m) =>
  m.errors.length
    ? m.errors.length +
      " fit or power warning" +
      (m.errors.length === 1 ? "" : "s")
    : m.count < 8
      ? m.count + " / 8 installed"
      : "Basic checks passed";
export const unit = (v, u) => (v == null ? "—" : v + " " + u);
export function metrics(m, money) {
  const [c, , r, g, , p] = m.parts;
  return {
    "Parts total": money(m.cost),
    "Selected extras": m.parts.slice(8).filter(Boolean).length,
    "Desk setup": money(
      m.parts.reduce(
        (sum, item, i) =>
          sum +
          (category(i) === 4 && item ? (m.prices[item.name] ?? item.price) : 0),
        0,
      ),
    ),
    "CPU cores / threads": c ? c.cores + " / " + c.threads : "—",
    "System memory": unit(r?.gb, "GB"),
    "Video memory": g?.integrated ? "Shared" : unit(g?.vram, "GB"),
    "Internal storage": unit(m.storage, "TB"),
    "Free M.2 SSD slots": m.freeSlots ?? "—",
    "Estimated load": unit(m.load, "W"),
    "PSU capacity": unit(p?.capacity, "W"),
    "Power margin": unit(m.spare, "W"),
    "GPU vendor PSU target": unit(g?.recommended, "W"),
    "GPU space left": unit(m.clearance, "mm"),
    "Cooler space left": unit(m.height, "mm"),
  };
}
export function exportCsv(m, stats, fx, currency, budget) {
  const price = (p) => m.prices[p.name] ?? p.price;
  const rows = [
    ["Part", "Model", "Specification", currency],
    ...m.parts
      .map((p, i) =>
        i >= 8 && !p
          ? null
          : [
              names[i],
              p?.name || "Missing",
              p ? spec[i](p) : "",
              p ? fx.local(price(p)) : "",
            ],
      )
      .filter(Boolean),
    [],
    ...Object.entries(stats),
    ["Budget " + currency, fx.local(budget)],
    ["ECB 2026-12-24", currency + " per USD", fx.rate],
    ["Status", status(m)],
    ...m.errors.map((e) => ["Warning", e.message]),
    [
      "Notes",
      "Example or custom prices. Estimated load includes 75 W overhead plus applicable add-ons. Verify specifications before purchase.",
    ],
  ];
  const a = document.createElement("a");
  a.download = "pc-lab.csv";
  a.href = URL.createObjectURL(
    new Blob(
      [
        rows
          .map((row) =>
            row
              .map((v) => '"' + String(v).replaceAll('"', '""') + '"')
              .join(","),
          )
          .join("\r\n"),
      ],
      { type: "text/csv" },
    ),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
