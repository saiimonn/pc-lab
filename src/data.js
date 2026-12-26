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

lessons.push([
  "Cooler",
  "CPU cooler",
  "Heat moves from the CPU into a metal base, along heat pipes and out through a stack of fins. A fan moves air over those fins to carry the heat away.",
  [
    ["Mount", "The mounting kit must support the CPU socket."],
    ["Height", "The side panel must close over the top of the cooler."],
    [
      "Heat load",
      "A bigger heatsink can dissipate more heat at lower fan speeds.",
    ],
  ],
  "What decides whether the side panel closes?",
  ["SSD size", "Cooler height", "Socket name"],
  1,
]);
