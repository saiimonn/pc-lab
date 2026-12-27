// Each row describes a physical option. Watts are planning allowances on the PC side only.
export const extras = [
  ["Second NVMe", "nvme", null],
  [
    "SATA SSD",
    "sata",
    [
      ["Samsung 870 EVO 1 TB", 85, "2.5 in · SATA III", 4, 1],
      ["Crucial MX500 2 TB", 139, "2.5 in · SATA III", 5, 2],
      ["Kingston A400 480 GB", 35, "2.5 in · SATA III", 3, 0.48],
    ],
  ],
  [
    "Hard drive",
    "hdd",
    [
      ["Seagate BarraCuda 2 TB", 59, "ST2000DM008 · 3.5 in", 12, 2],
      ["WD Blue 4 TB", 89, "WD40EZAX · 3.5 in", 12, 4],
      ["Toshiba N300 8 TB", 189, "NAS · 3.5 in", 15, 8],
    ],
  ],
  [
    "Case fans",
    "fans",
    [
      ["ARCTIC P12 PWM PST", 10, "120 mm · single", 3],
      ["Noctua NF-A12x25 PWM", 32, "120 mm · single", 3],
      ["Corsair iCUE AF120 RGB Elite", 89, "120 mm · triple kit", 12],
      ["Lian Li UNI FAN SL120 V2", 89, "120 mm · triple kit", 12],
    ],
  ],
  [
    "Fan hub",
    "hub",
    [
      ["ARCTIC Case Fan Hub", 12, "10 PWM ports · SATA power", 2],
      ["Corsair Commander Core XT", 59, "6 PWM + RGB · internal USB", 4],
    ],
  ],
  [
    "Lighting",
    "strip",
    [
      ["Phanteks Neon M1", 24, "1 m · 5 V addressable RGB", 9],
      [
        "Corsair iCUE Lighting Node PRO",
        55,
        "4 RGB strips · USB controller",
        12,
      ],
    ],
  ],
  [
    "Thermal paste",
    "paste",
    [
      ["ARCTIC MX-6", 8, "4 g syringe"],
      ["Noctua NT-H2", 13, "3.5 g syringe"],
      ["Thermal Grizzly Kryonaut", 10, "1 g syringe"],
    ],
  ],
  [
    "GPU support",
    "support",
    [
      ["DeepCool GH-01", 16, "Adjustable support bracket"],
      ["Cooler Master ELV8", 27, "ARGB · horizontal bracket", 3],
    ],
  ],
  [
    "Wi-Fi",
    "wifi",
    [
      ["TP-Link Archer TX3000E", 46, "PCIe x1 · Wi-Fi 6 + Bluetooth", 6],
      ["ASUS PCE-AXE58BT", 69, "PCIe x1 · Wi-Fi 6E + Bluetooth", 7],
    ],
  ],
  [
    "Ethernet",
    "nic",
    [
      ["TP-Link TX201", 26, "PCIe x1 · 2.5 GbE", 5],
      ["ASUS XG-C100C", 99, "PCIe x4 · 10 GbE", 12],
    ],
  ],
  [
    "Sound card",
    "audio",
    [
      ["Creative Sound Blaster Z SE", 99, "PCIe x1 · 5.1 channels", 7],
      ["ASUS Xonar SE", 45, "PCIe x1 · 5.1 channels", 5],
    ],
  ],
  [
    "Capture card",
    "capture",
    [
      ["Elgato 4K60 Pro MK.2", 219, "PCIe x4 · HDMI capture", 12],
      ["AVerMedia Live Gamer 4K GC573", 199, "PCIe x4 · HDMI capture", 12],
      ["Elgato HD60 X", 149, "External USB · HDMI capture", 5],
    ],
  ],
  [
    "USB expansion",
    "usb",
    [
      ["StarTech PEXUSB3S4V", 48, "PCIe x1 · 4 USB-A", 8],
      ["Inateck KT4001", 24, "PCIe x1 · 4 USB-A", 8],
    ],
  ],
  [
    "External drive",
    "portable",
    [
      ["Samsung T7 Shield 1 TB", 99, "USB-C · rugged SSD"],
      ["SanDisk Extreme Portable 2 TB", 169, "USB-C · portable SSD"],
    ],
  ],
  [
    "Optical drive",
    "optical",
    [
      ["ASUS ZenDrive U9M", 39, "External USB DVD writer"],
      ["LG GP65NB60", 29, "External USB DVD writer"],
    ],
  ],
  [
    "Display",
    "screen",
    [
      ["AOC 24G2", 149, "24 class · 1080p · 144 Hz"],
      ["LG UltraGear 27GP850-B", 299, "27 in · 1440p · 165 Hz"],
      ["Dell UltraSharp U2723QE", 469, "27 in · 4K · 60 Hz"],
      ["Alienware AW3423DWF", 749, "34 in · 3440 × 1440 · 165 Hz OLED"],
    ],
  ],
  [
    "Keyboard",
    "keys",
    [
      ["Keychron K2 V2", 79, "75% · mechanical"],
      ["Logitech G Pro X TKL", 149, "Tenkeyless · wireless"],
      ["Razer Huntsman Mini", 89, "60% · optical"],
      ["Logitech MX Keys S", 109, "Full size · wireless"],
    ],
  ],
  [
    "Mouse",
    "mouse",
    [
      ["Logitech G305", 39, "Wireless · 6 buttons"],
      ["Logitech G502 HERO", 49, "Wired · adjustable weights"],
      ["Razer DeathAdder V3 Pro", 119, "Wireless · ergonomic"],
    ],
  ],
  [
    "Headset",
    "headset",
    [
      ["HyperX Cloud III", 89, "Wired · detachable microphone"],
      ["Logitech G733", 119, "Wireless · RGB"],
      ["SteelSeries Arctis Nova 7", 149, "Wireless · Bluetooth"],
    ],
  ],
  [
    "Speakers",
    "speakers",
    [
      ["Creative Pebble V3", 39, "2.0 · USB-C"],
      ["Edifier R1280T", 119, "2.0 · powered bookshelf"],
    ],
  ],
  [
    "Microphone",
    "mic",
    [
      ["HyperX QuadCast", 99, "USB · condenser"],
      ["Shure MV7", 229, "USB / XLR · dynamic"],
      ["Blue Yeti", 109, "USB · condenser"],
    ],
  ],
  [
    "Webcam",
    "camera",
    [
      ["Logitech C920s", 59, "1080p · privacy shutter"],
      ["Insta360 Link", 219, "4K · gimbal"],
      ["Razer Kiyo", 69, "1080p · ring light"],
    ],
  ],
  [
    "Controller",
    "pad",
    [
      ["Xbox Wireless Controller", 59, "Bluetooth · asymmetric sticks"],
      ["Sony DualSense", 69, "USB-C · symmetrical sticks"],
    ],
  ],
  [
    "Power backup",
    "ups",
    [
      ["APC Back-UPS BX950MI", 119, "950 VA · 520 W · 230 V"],
      ["APC Back-UPS BX1600MI", 219, "1600 VA · 900 W · 230 V"],
    ],
  ],
  [
    "Desk mat",
    "mat",
    [
      ["SteelSeries QcK Large", 19, "450 × 400 mm"],
      ["Razer Gigantus V2 XXL", 39, "940 × 410 mm"],
    ],
  ],
];
export const groups = [
  "Core parts",
  "Drives",
  "Cooling & lighting",
  "Expansion",
  "Desk setup",
];
export const category = (i) =>
  i < 8 ? 0 : i < 11 ? 1 : i < 16 ? 2 : i < 21 ? 3 : 4;
export const extraNames = extras.map(([name]) => name);
export function addExtras(models, spec) {
  for (const [, kind, options] of extras) {
    models.push(
      options
        ? options.map(([name, price, detail, watts = 0, tb = 0], variant) => ({
            name,
            price,
            detail,
            watts,
            tb,
            kind,
            variant,
          }))
        : models[4].map((p) => ({
            ...p,
            kind,
            watts: 7,
            detail: "M.2 2280 · PCIe 4.0 NVMe",
          })),
    );
    spec.push((p) => p.detail);
  }
}
