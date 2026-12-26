export const lessons = [
  [
    "CPU",
    "Processor (CPU)",
    "The central processing unit runs instructions. Every time you open an app or move a character in a game, the CPU works out what happens next.",
    [
      ["Cores", "Each core can work on a separate task."],
      [
        "Clock speed",
        "Measured in GHz, this tells you how many cycles a core runs each second.",
      ],
      ["Socket", "The CPU must fit the socket on your motherboard."],
    ],
    "What must match between the CPU and motherboard?",
    ["Socket", "Clock speed", "Core count"],
    0,
  ],
  [
    "Motherboard",
    "Motherboard",
    "The motherboard is the main circuit board. It connects the processor, memory, storage and graphics card so they can exchange data.",
    [
      [
        "Chipset",
        "Determines which processor families and features the board supports.",
      ],
      ["Form factor", "ATX boards need more room than Micro-ATX boards."],
      [
        "Memory slots",
        "Each board takes a specific memory generation, such as DDR5.",
      ],
    ],
    "Which board fits a Micro-ATX-only case?",
    ["ATX", "Micro-ATX", "Extended ATX"],
    1,
  ],
  [
    "RAM",
    "Memory (RAM)",
    "Random access memory holds the data your CPU needs right now. Open apps share this space. When the power goes off, its contents disappear.",
    [
      ["Capacity", "More gigabytes let you keep more apps open at once."],
      [
        "Generation",
        "DDR4 and DDR5 use different electrical connections and notches.",
      ],
      [
        "Channels",
        "Two matching sticks in the recommended slots can transfer data in parallel.",
      ],
    ],
    "Which kit fits a DDR5 board?",
    ["DDR4", "Either generation", "DDR5"],
    2,
  ],
  [
    "GPU",
    "Graphics card (GPU)",
    "The graphics processing unit calculates many pixels at once. It turns scenes into images for your monitor and accelerates work like video editing.",
    [
      ["Video memory", "VRAM holds textures and other data the GPU uses."],
      [
        "Card length",
        "Measure space between the rear slots and the front fans.",
      ],
      [
        "Power",
        "Check the recommended system wattage and required power cables.",
      ],
    ],
    "Will a 348 mm card fit in 315 mm of space?",
    ["Yes", "No"],
    1,
  ],
  [
    "SSD",
    "Storage (SSD)",
    "A solid-state drive stores your operating system, apps and files. Unlike RAM, it keeps data even when you shut down.",
    [
      ["Capacity", "A 2 TB drive stores about twice as much as a 1 TB drive."],
      ["M.2 size", "An M.2 2280 drive measures 22 mm by 80 mm."],
      ["NVMe", "This protocol lets an SSD communicate over PCI Express lanes."],
    ],
    "Where should a saved photo stay after shutdown?",
    ["SSD", "RAM", "CPU cache"],
    0,
  ],
  [
    "PSU",
    "Power supply (PSU)",
    "The power supply converts electricity from the wall into the low-voltage power your PC components use.",
    [
      [
        "Wattage",
        "The rated output tells you how much power the supply can deliver.",
      ],
      [
        "Connectors",
        "Check the plugs needed by your board, CPU and graphics card.",
      ],
      ["Efficiency", "Higher efficiency means less energy is wasted as heat."],
    ],
    "Which meets an 850 W recommendation?",
    ["550 W", "650 W", "850 W"],
    2,
  ],
  [
    "Case",
    "PC case",
    "The case holds the parts in place and guides air through the system. Its size limits which boards, coolers and graphics cards fit.",
    [
      ["Board support", "The case needs mounting holes for your board size."],
      [
        "Clearance",
        "Front fans and radiators can reduce space for a long GPU.",
      ],
      [
        "Airflow",
        "Intake fans bring in cool air. Exhaust fans push hot air out.",
      ],
    ],
    "What can reduce graphics card clearance?",
    ["Extra SSD capacity", "A front radiator", "Faster RAM"],
    1,
  ],
];
export const models = [
  [
    ["AMD Ryzen 5 7600", "AM5 · 6 cores"],
    ["Intel Core i5-13400", "LGA1700 · 10 cores"],
    ["AMD Ryzen 7 7700", "AM5 · 8 cores"],
  ],
  [
    ["MSI PRO B650M-A WIFI", "AM5 · DDR5 · Micro-ATX"],
    ["MSI PRO B760-P WIFI DDR4", "LGA1700 · DDR4 · ATX"],
  ],
  [
    ["Corsair Vengeance 32 GB", "DDR5 · 2 × 16 GB"],
    ["Corsair Vengeance LPX 16 GB", "DDR4 · 2 × 8 GB"],
    ["Kingston Fury Beast 16 GB", "DDR5 · 2 × 8 GB"],
  ],
  [
    ["ASUS Dual RTX 4060", "8 GB · 227.2 mm · 550 W recommended"],
    ["ASUS TUF RTX 4080 SUPER OC", "16 GB · 348.2 mm · 850 W recommended"],
  ],
  [
    ["Samsung 980 PRO 1 TB", "M.2 2280 · PCIe 4.0 NVMe"],
    ["WD Black SN850X 2 TB", "M.2 2280 · PCIe 4.0 NVMe"],
  ],
  [
    ["Corsair RM650", "650 W · ATX"],
    ["Corsair RM850e", "850 W · ATX"],
  ],
  [
    ["Corsair 4000D Airflow", "ATX / Micro-ATX · 360 mm GPU"],
    ["Fractal Meshify C Mini", "Micro-ATX · 315 mm GPU"],
  ],
];
export function conflicts([cpu, board, ram, gpu, ssd, psu, tower]) {
  const errors = [];
  if (cpu != null && board != null && (cpu === 1) !== (board === 1))
    errors.push([
      0,
      1,
      "The CPU uses " +
        (cpu === 1 ? "LGA1700" : "AM5") +
        " but the board has an " +
        (board ? "LGA1700" : "AM5") +
        " socket. Match their sockets.",
    ]);
  if (ram != null && board != null && (ram === 1) !== (board === 1))
    errors.push([
      1,
      2,
      "This board requires " +
        (board ? "DDR4" : "DDR5") +
        ". Change the memory kit or board.",
    ]);
  if (board === 1 && tower === 1)
    errors.push([
      1,
      6,
      "The ATX board is too large for this Micro-ATX case. Try the 4000D.",
    ]);
  if (gpu === 1 && tower === 1)
    errors.push([
      3,
      6,
      "The 348.2 mm GPU exceeds the 315 mm clearance. Try the 4000D or RTX 4060.",
    ]);
  if (gpu === 1 && psu === 0)
    errors.push([
      3,
      5,
      "ASUS recommends 850 W for this GPU. Try the RM850e or RTX 4060.",
    ]);
  return errors;
}
