import { addExtras } from "./extras.js";
// Prices are editable examples in USD. Indices stay stable for saved builds.
const cpu = (name, price, cores, threads, watts) => ({
  name,
  price,
  cores,
  threads,
  watts,
  socket: name.startsWith("AMD") ? "AM5" : "LGA1700",
});
const board = (name, price, socket, ddr, size, slots) => ({
  name: "MSI " + name,
  price,
  socket,
  ddr,
  size,
  slots,
});
const ram = (name, price, gb, ddr, speed, cl) => ({
  name,
  price,
  gb,
  ddr,
  speed,
  cl,
});
const gpu = (name, price, vram, length, watts, recommended, plug) => ({
  name: "ASUS " + name,
  price,
  vram,
  length,
  watts,
  recommended,
  plug,
});
const ssd = (name, price, tb) => ({ name, price, tb });
const psu = (name, price, capacity) => ({
  name: "Corsair " + name,
  price,
  capacity,
});
const tower = (name, price, size, gpuMax, coolerMax) => ({
  name,
  price,
  size,
  gpuMax,
  coolerMax,
});
const cooler = (name, price, height) => ({
  name: "Noctua " + name,
  price,
  height,
});
export const models = [
  [
    cpu("AMD Ryzen 5 7600", 179, 6, 12, 88),
    cpu("Intel Core i5-13400", 169, 10, 16, 154),
    cpu("AMD Ryzen 7 7700", 269, 8, 16, 88),
    cpu("AMD Ryzen 5 7600X", 199, 6, 12, 142),
    cpu("AMD Ryzen 7 7800X3D", 379, 8, 16, 162),
    cpu("AMD Ryzen 9 7900", 349, 12, 24, 88),
    cpu("Intel Core i5-12400F", 109, 6, 12, 117),
    cpu("Intel Core i5-13600K", 239, 14, 20, 181),
    cpu("Intel Core i7-13700K", 319, 16, 24, 253),
  ],
  [
    board("PRO B650M-A WIFI", 149, "AM5", 5, "mATX", 2),
    board("PRO B760-P WIFI DDR4", 139, "LGA1700", 4, "ATX", 2),
    board("MAG B650 TOMAHAWK WIFI", 199, "AM5", 5, "ATX", 3),
    board("PRO B760M-A WIFI DDR4", 129, "LGA1700", 4, "mATX", 2),
    board("MAG B760 TOMAHAWK WIFI", 179, "LGA1700", 5, "ATX", 3),
  ],
  [
    ram("Corsair Vengeance 32 GB", 99, 32, 5, 6000, 30),
    ram("Corsair Vengeance LPX 16 GB", 39, 16, 4, 3200, 16),
    ram("Kingston Fury Beast 16 GB", 59, 16, 5, 5200, 40),
    ram("G.Skill Flare X5 64 GB", 199, 64, 5, 6000, 30),
    ram("Kingston Fury Beast 32 GB", 69, 32, 4, 3200, 16),
    ram("G.Skill Ripjaws V 64 GB", 119, 64, 4, 3200, 16),
  ],
  [
    gpu("Dual RTX 4060", 299, 8, 227.2, 115, 550, 8),
    gpu("TUF RTX 4080 SUPER OC", 1099, 16, 348.2, 320, 850, 16),
    gpu("Dual RTX 4070 SUPER EVO OC", 619, 12, 227.2, 220, 750, 16),
    gpu("Dual RTX 5060 OC Advanced", 329, 8, 228, 145, 550, 8),
    gpu("Dual RTX 3060 V2 OC", 259, 12, 200, 170, 650, 8),
  ],
  [
    ssd("Samsung 980 PRO 1 TB", 89, 1),
    ssd("WD Black SN850X 2 TB", 149, 2),
    ssd("Samsung 990 PRO 2 TB", 169, 2),
    ssd("Crucial T500 1 TB", 79, 1),
    ssd("WD Black SN850X 4 TB", 299, 4),
    ssd("Kingston NV2 500 GB", 39, 0.5),
  ],
  [
    psu("RM650", 89, 650),
    psu("RM850e", 129, 850),
    psu("RM750e", 109, 750),
    psu("RM1000e", 169, 1000),
  ],
  [
    tower("Corsair 4000D Airflow", 99, "ATX", 360, 170),
    tower("Fractal Meshify C Mini", 89, "mATX", 315, 172),
    tower("Fractal Pop Air", 89, "ATX", 405, 170),
    tower("Cooler Master Q300L", 49, "mATX", 360, 159),
  ],
  [
    cooler("NH-U12S redux", 55, 158),
    cooler("NH-D15S", 99, 160),
    cooler("NH-U9S", 65, 125),
  ],
];
models[0].push(
  ...[
    ["5600", 109, 6, 12, 88],
    ["5700X", 149, 8, 16, 88],
    ["5800X3D", 279, 8, 16, 142],
  ].map(([id, ...a], i) => ({
    ...cpu("AMD Ryzen " + (i ? 7 : 5) + " " + id, ...a),
    socket: "AM4",
    noVideo: true,
  })),
  cpu("AMD Ryzen 5 8600G", 169, 6, 12, 88),
  cpu("AMD Ryzen 7 8700G", 249, 8, 16, 88),
  cpu("AMD Ryzen 7 9700X", 299, 8, 16, 88),
  cpu("AMD Ryzen 7 9800X3D", 479, 8, 16, 162),
  cpu("AMD Ryzen 9 9950X", 549, 16, 32, 230),
  cpu("Intel Core i5-14400F", 169, 10, 16, 148),
  cpu("Intel Core i7-14700K", 359, 20, 28, 253),
  cpu("Intel Core i9-14900K", 449, 24, 32, 253),
);
models[1].push(
  ...[
    ["ASUS TUF GAMING B550-PLUS WIFI II", 139, "AM4", 4, "ATX", 2],
    ["Gigabyte B550M DS3H rev 1.5", 89, "AM4", 4, "mATX", 2],
    ["ASRock B650M Pro RS WiFi", 139, "AM5", 5, "mATX", 3],
    ["Gigabyte B650 EAGLE AX", 159, "AM5", 5, "ATX", 3],
    ["ASUS PRIME B760-PLUS", 139, "LGA1700", 5, "ATX", 3],
  ].map(([name, ...args]) => ({ ...board(name, ...args), name })),
);
models[2].push(
  ram("Corsair Vengeance RGB 64 GB", 209, 64, 5, 6000, 30),
  ram("G.Skill Trident Z5 RGB 32 GB", 129, 32, 5, 6400, 32),
  ram("Corsair Vengeance RGB Pro 32 GB", 79, 32, 4, 3600, 18),
);
models[3].push(
  ...[
    ["Sapphire PULSE Radeon RX 7600", 249, 8, 240, 185, 550, 8],
    ["Sapphire PULSE Radeon RX 7800 XT", 489, 16, 280, 266, 700, "2 × 8"],
    ["Sapphire PULSE Radeon RX 9070 XT", 659, 16, 320, 304, 750, "2 × 8"],
    ["ASRock Intel Arc B570 Challenger OC", 219, 10, 249, 150, 600, 8],
    ["ASRock Intel Arc B580 Challenger OC", 279, 12, 249, 190, 650, 8],
    ["NVIDIA GeForce RTX 5070 FE", 549, 12, 242, 250, 650, 16],
    ["NVIDIA GeForce RTX 5080 FE", 999, 16, 304, 360, 850, 16],
    ["NVIDIA GeForce RTX 5090 FE", 1999, 32, 304, 575, 1000, 16],
  ].map(([name, ...args]) => ({ ...gpu(name, ...args), name })),
  { name: "Integrated graphics", integrated: true, price: 0, watts: 0 },
);
models[4].push(
  ssd("Samsung 990 PRO 4 TB", 319, 4),
  ssd("Lexar NM790 2 TB", 129, 2),
  ssd("Kingston KC3000 1 TB", 89, 1),
);
models[5].push(
  { name: "Seasonic Focus GX-750", price: 115, capacity: 750 },
  { name: "be quiet! Pure Power 12 M 850W", price: 139, capacity: 850 },
  { name: "MSI MAG A650GL", price: 79, capacity: 650 },
);
models[6].push(
  tower("Fractal North TG", 139, "ATX", 355, 170),
  tower("Fractal Pop Mini Air", 99, "mATX", 365, 170),
);
models[7].push(
  { name: "ARCTIC Liquid Freezer III 240", price: 89, rad: 38 },
  { name: "NZXT Kraken 240", price: 139, rad: 27 },
  { name: "Thermalright Peerless Assassin 120 SE", height: 155, price: 39 },
);
export const spec = [
  (p) =>
    `${p.socket} · ${p.cores} cores / ${p.threads} threads · ${p.watts} W allowance`,
  (p) => `${p.socket} · DDR${p.ddr} · ${p.size} · ${p.slots} M.2`,
  (p) => `DDR${p.ddr}-${p.speed} · CL${p.cl} · 2 × ${p.gb / 2} GB`,
  (p) =>
    p.integrated
      ? "Uses the CPU graphics engine and shared RAM"
      : `${p.vram} GB · ${p.length} mm · ${p.watts} W · ${p.plug}-pin · ${p.recommended} W PSU`,
  (p) => "M.2 2280 · PCIe 4.0 NVMe",
  (p) => `${p.capacity} W · ATX · 80 PLUS Gold`,
  (p) => `${p.size} · GPU ≤ ${p.gpuMax} mm · cooler ≤ ${p.coolerMax} mm`,
  (p) =>
    p.rad
      ? `240 mm liquid · ${p.rad} mm radiator`
      : `${p.height} mm · air · AM4 / AM5 / LGA1700`,
];
addExtras(models, spec);
export const starter = models.map((_, i) => (i < 8 ? 0 : null));
export const resolve = (ids) => models.map((list, i) => list[ids[i]]);
export function assess(ids, prices = {}) {
  const parts = resolve(ids);
  const [c, b, r, g, s, p, t, f] = parts;
  const errors = [];
  const issue = (a, b, message, advisory = false) =>
    errors.push({ a, b, message, advisory });
  const cost = parts.reduce(
    (sum, v) => sum + (v ? (prices[v.name] ?? v.price) : 0),
    0,
  );
  const optionalWatts =
    parts.slice(8).reduce((n, item) => n + (item?.watts || 0), 0) +
    (f?.rad ? 10 : 0);
  const load = c && g ? c.watts + g.watts + 75 + optionalWatts : null;
  const storage = parts.reduce((n, item) => n + (item?.tb || 0), 0);
  const front = f?.rad && t?.name.includes("Q300L") ? f.rad + 25 : 0;
  const freeSlots = b ? b.slots - Number(!!s) - Number(!!parts[8]) : null;
  if (g?.integrated && (c?.noVideo || c?.name.endsWith("F")))
    issue(
      0,
      3,
      "This CPU has no integrated graphics. Add a graphics card or change CPU.",
    );
  const pci = parts
    .map((v, i) => (v?.detail?.startsWith("PCIe") ? i : null))
    .filter((i) => i !== null);
  if (b && pci.length > (b.size === "mATX" ? 1 : 2))
    for (const i of pci)
      issue(
        1,
        i,
        "Multiple PCIe cards may overlap. Check available lanes and slot spacing.",
        true,
      );
  if (f?.rad && t?.name.includes("Mini") && r?.name.includes("RGB"))
    issue(
      7,
      2,
      "Check tall RGB memory against the top radiator before buying.",
      true,
    );
  if (t?.name.includes("Q300L") && parts[11]?.detail.includes("triple"))
    issue(
      6,
      11,
      "Only two front fan positions. Split the kit across mounting locations.",
      true,
    );

  const spare = load && p ? p.capacity - load : null;
  const clearance =
    g && !g.integrated && t
      ? Math.round((t.gpuMax - front - g.length) * 10) / 10
      : null;
  const height = f?.height && t ? t.coolerMax - f.height : null;
  if (c && b && c.socket !== b.socket)
    issue(
      0,
      1,
      `The CPU needs ${c.socket}. Choose a ${c.socket} board or a ${b.socket} processor.`,
    );
  if (b && r && b.ddr !== r.ddr)
    issue(
      1,
      2,
      `Choose DDR${b.ddr} memory for this board. DDR${r.ddr} will not fit.`,
    );
  if (b?.size === "ATX" && t?.size === "mATX")
    issue(1, 6, "Choose a Micro-ATX board or a larger ATX case.");
  if (clearance < 0)
    issue(
      3,
      6,
      `The GPU is ${-clearance} mm too long. Choose a case with at least ${g.length + front} mm of clearance.`,
    );
  if (height < 0)
    issue(
      7,
      6,
      `The cooler is ${-height} mm too tall. Choose a lower cooler or a wider case.`,
    );
  if (p && g && p.capacity < g.recommended)
    issue(
      3,
      5,
      `${g.name.split(" ")[0]} recommends ${g.recommended} W for this GPU. The selected PSU supplies ${p.capacity} W.`,
    );
  if (spare < 0)
    issue(
      0,
      5,
      `Estimated load exceeds supply by ${-spare} W. Increase PSU capacity.`,
    );
  return {
    cost,
    prices,
    load,
    spare,
    clearance,
    height,
    parts,
    errors,
    storage,
    optionalWatts,
    freeSlots,
    count: parts.slice(0, 8).filter(Boolean).length,
  };
}
