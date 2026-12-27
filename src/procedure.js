// Coordinates refer to the practice models, never to a vendor pinout.
export const phases = [
  "Prepare",
  "Mainboard",
  "Mount",
  "Cooling",
  "Cables",
  "Graphics",
  "First boot",
];
export function mountingPoints(board) {
  const y = board.size === "ATX" ? 351 : 315;
  return [
    [137, 85],
    [388, y],
    [137, y],
    [388, 85],
    [137, 216],
    [388, 216],
    [260, 85],
    [260, y],
    ...(board.size === "ATX" ? [[260, 216]] : []),
  ];
}
export function procedure(parts, factory = false) {
  const [cpu, board, ram, gpu, ssd, psu, tower, cooler] = parts;
  const liquid = !!cooler.rad,
    kraken = cooler.name.includes("Kraken"),
    am4 = board.socket === "AM4";
  const contactFrame = liquid && !kraken && board.socket === "LGA1700";
  const frontRad = liquid && tower.name.includes("Q300L");
  const points = mountingPoints(board);
  const steps = [];
  let phase = 0;
  function step(
    id,
    title,
    text,
    tool,
    targets,
    mode = "place",
    scene = "case",
    index = null,
  ) {
    steps.push({ phase, id, title, text, tool, targets, mode, scene, index });
  }
  function plug(id, title, text, tool, port, index) {
    step(id, title, text, tool, [[310, 240, port]], "plug", "ports", index);
  }
  const driver = (id, title, text, targets, scene = "case", index) =>
    step(id, title, text, "Phillips driver", targets, "driver", scene, index);
  const prep =
    "Check your exact manuals for mounting holes, connector locations and screw sizes. The workbench uses a practice layout.";
  driver(
    "open",
    "Open the case",
    "Start with the PSU switched off and unplugged. Use a clean, static-safe workspace. Support the panel and bring the screwdriver to each fastener.",
    [
      [83, 54],
      [83, 459],
    ],
    "case",
    6,
  );
  step(
    "panel",
    "Lift the panel",
    "Slide the panel clear and rest it on a padded surface. Remove the accessory box and sort the case, board and drive screws by thread.",
    "Lift off",
    [[316, 252, "Lift panel"]],
    "slide",
    "case",
    6,
  );
  step(
    "posts",
    "Set standoffs",
    `Match each brass standoff to a plated hole on the ${board.size} board. Remove extra posts that could touch its underside. ${prep}`,
    "Brass standoff",
    points,
    "place",
    "case",
    1,
  );
  step(
    "shield",
    "Fit rear I/O",
    "Align the rear ports with the opening. For a separate shield, seat it before mounting the board. An integrated shield travels with the motherboard.",
    "I/O shield",
    [[103, 151, "Rear opening"]],
    "place",
    "case",
    1,
  );
  phase = 1;
  if (contactFrame)
    step(
      "backplate",
      "Support the socket",
      "Support the socket backplate on flat padding before fitting the ARCTIC contact frame.",
      "Support pad",
      [[310, 246, "Socket"]],
      "place",
      "cpu",
      7,
    );
  step(
    "lever",
    "Open the socket",
    `Rest the board on its box, then release the ${board.socket} lever. ${am4 ? "Raise it fully. The processor has delicate underside pins." : "Lift the load plate as shown in the board manual. Keep fingers away from the socket contacts."}`,
    "Release latch",
    [[433, 238, "Lift lever"]],
    "slide",
    "cpu",
    0,
  );
  step(
    "cpu",
    "Seat the CPU",
    "Match the gold corner triangle to the socket marker and align the notches. Lower the CPU straight in by its edges. If it rocks or resists, lift and realign it.",
    "Processor",
    [[310, 246, "Align triangles"]],
    "place",
    "cpu",
    0,
  );
  if (contactFrame) {
    step(
      "frame",
      "Align contact frame",
      "With the CPU in place and the backplate supported, follow the ARCTIC LGA1700 diagram to remove the stock retention mechanism. Save the original parts. Align the frame over the CPU.",
      "Contact frame",
      [[310, 246, "Align frame"]],
      "place",
      "cpu",
      7,
    );
    driver(
      "lock",
      "Fasten the frame",
      "Follow the ARCTIC tightening sequence and torque instructions. Keep the backplate supported until the frame is secure.",
      [
        [191, 125],
        [429, 367],
        [429, 125],
        [191, 367],
      ],
      "cpu",
      7,
    );
  } else
    step(
      "lock",
      "Lock the socket",
      am4
        ? "Verify that the processor sits flat and lower the retention lever."
        : "Close the load plate and secure the lever under its catch. Follow the socket instructions for the protective cap and keep it for service.",
      "Lock lever",
      [[433, 238, "Latch socket"]],
      "slide",
      "cpu",
      0,
    );
  for (const i of [4, 8])
    if (parts[i]) {
      const y = i === 4 ? 239 : 295;
      step(
        "ssd" + i,
        "Insert the SSD",
        "Check the slot supports NVMe and set the retainer to 2280. Remove the heatsink if fitted. Align the notch and slide the drive in at about 30 degrees.",
        "M.2 drive",
        [[247, y, "M.2 socket"]],
        "place",
        "board",
        i,
      );
      driver(
        "retain" + i,
        "Secure the SSD",
        "Lower the free end and secure it using the supplied screw or tool-free latch. Peel any thermal pad liner before refitting the heatsink.",
        [[176, y]],
        "board",
        i,
      );
    }
  step(
    "clips",
    "Open the clips",
    "For this practice board, use A2 and B2 first. Check your manual for the preferred pair. Open only the movable latches on those slots.",
    "Open latch",
    [
      [330, 103, "A2"],
      [368, 103, "B2"],
    ],
    "slide",
    "ram",
    2,
  );
  for (const [slot, x] of [
    ["A2", 330],
    ["B2", 368],
  ])
    step(
      "ram" + slot,
      "Fit memory " + slot,
      `Align the offset notch with the ridge in ${slot}. Press evenly at both ends until the latches engage. Verify that the module is level.`,
      "Memory stick",
      [[x, 165, slot]],
      "place",
      "ram",
      2,
    );
  if (!contactFrame)
    step(
      "bracket",
      "Fit the cooler kit",
      `Select the ${cpu.socket} hardware. Follow the cooler guide for the correct backplate, spacers and mounting bars. ${cpu.socket === "AM5" ? "Keep the stock AM5 backplate in place." : ""}`,
      "Mounting bars",
      [
        [182, 165, "Left bar"],
        [295, 165, "Right bar"],
      ],
      "place",
      "board",
      7,
    );
  phase = 2;

  step(
    "psu",
    "Slide in the PSU",
    "Use only cables approved for this exact power supply. Attach needed modular leads before insertion. Aim the intake at a clear, filtered vent and keep the AC cord disconnected.",
    "Power supply",
    [[183, 427, "PSU bay"]],
    "place",
    "case",
    5,
  );
  driver(
    "psuscrews",
    "Secure the PSU",
    "Use the four correct PSU screws through the rear mounting plate. Start each screw gently by hand and tighten evenly.",
    [
      [130, 139],
      [490, 368],
      [130, 368],
      [490, 139],
    ],
    "rear",
    5,
  );
  step(
    "route",
    "Route the leads",
    "Feed the CPU power cable through the top opening before the board blocks access. Route the main ATX lead through the side opening and leave slack.",
    "Route cable",
    [
      [164, 48, "CPU lead"],
      [431, 196, "ATX lead"],
    ],
    "place",
    "case",
    5,
  );
  step(
    "mount",
    "Lower the board",
    "Support the board by its edges. Guide the rear ports through the I/O opening. Lower it onto the standoffs without dragging it. Check that every hole lines up.",
    "Motherboard",
    [[257, 197, "Board tray"]],
    "place",
    "case",
    1,
  );
  driver(
    "screws",
    "Screw down the board",
    "Start each board screw loosely in its standoff. Work across opposite corners, then snug each screw just until secure. Stop if the board bends or a screw resists.",
    points,
    "case",
    1,
  );
  for (const i of [9, 10])
    if (parts[i]) {
      step(
        "drive" + i,
        "Install the drive",
        "Secure the drive in a matching tray using the case rails or drive screws. Leave the SATA connectors accessible from the cable side.",
        "Drive tray",
        [[i === 9 ? 431 : 365, 426, "Drive bay"]],
        "place",
        "case",
        i,
      );
      plug(
        "data" + i,
        "Attach SATA data",
        "Connect the narrow, L-shaped data cable from the drive to an enabled motherboard SATA port.",
        "SATA data",
        "SATA",
        i,
      );
      plug(
        "power" + i,
        "Power the drive",
        "Connect the wider keyed power socket to the PSU peripheral harness.",
        "Drive power",
        "SATA power",
        i,
      );
    }
  phase = 3;
  if (liquid) {
    step(
      "rad",
      "Fit the radiator",
      `Use the ${frontRad ? "front" : "top"} mount. Fit both fans following the airflow arrows. Use the supplied screws of the right length. Keep the top of the radiator above the pump and avoid tight tube bends.`,
      "Radiator",
      [[frontRad ? 491 : 271, frontRad ? 240 : 44, "Radiator mount"]],
      "place",
      "case",
      7,
    );
    driver(
      "radiator",
      "Bolt the radiator",
      "Start opposite corners and secure all mounting positions in the cooler guide. Keep screw tips clear of the radiator channels.",
      [
        [128, 156],
        [492, 363],
        [492, 156],
        [128, 363],
        [279, 156],
        [341, 363],
        [341, 156],
        [279, 363],
      ],
      "radiator",
      7,
    );
    if (!kraken)
      step(
        "pwm",
        "Fit the pump lead",
        "For the Liquid Freezer III practice path, attach the single combined PWM control lead to the pump before mounting.",
        "PWM harness",
        [[242, 168, "Pump connector"]],
        "place",
        "case",
        7,
      );
  }
  step(
    "film",
    "Remove the cover",
    "Remove any plastic film or protective cover from the cooler base. Check for a factory coating before touching the paste syringe. Never add fresh paste over existing paste.",
    "Remove cover",
    [[310, 238, "Uncover base"]],
    "slide",
    "cpu",
    7,
  );
  if (!factory) {
    const five =
      parts[14]?.name.includes("NT-H2") ||
      (!parts[14] && cooler.name.startsWith("Noctua"));
    step(
      "paste",
      "Apply thermal paste",
      `For practice, both surfaces are clean and dry. ${five ? "For this Noctua paste exercise, place four small dots near the corners and one larger dot in the center." : "Place a small dot in the center for this exercise. Follow your compound’s instructions for the actual amount and pattern."} Never put paste on socket contacts.`,
      "Paste syringe",
      five
        ? [
            [248, 184],
            [372, 184],
            [248, 308],
            [372, 308],
            [310, 246],
          ]
        : [[310, 246, "Dispense paste"]],
      "paste",
      "cpu",
      parts[14] ? 14 : 7,
    );
  }
  step(
    "sink",
    liquid ? "Seat the pump" : "Seat the cooler",
    liquid
      ? "Lower the cold plate evenly over the CPU. Keep the hoses clear of the fans."
      : "Align the heatsink with its mounts. Lower it straight onto the CPU. Leave clearance for RAM and aim airflow toward the exhaust.",
    "Cooler",
    [[240, 165, "CPU mount"]],
    "place",
    "case",
    7,
  );
  driver(
    "tension",
    "Balance pressure",
    "Alternate a few turns at a time between opposite fasteners. Use the stop or torque specified by the cooler maker. Refit the fan clips if removed.",
    kraken
      ? [
          [213, 151],
          [407, 341],
          [407, 151],
          [213, 341],
        ]
      : [
          [196, 246],
          [424, 246],
        ],
    "heatsink",
    7,
  );
  plug(
    "cpuFan",
    "Connect cooling",
    kraken
      ? "Route the pump tach lead to the monitored CPU fan header. Connect the radiator fans to the supplied harness."
      : liquid
        ? "Connect the combined PWM lead to the CPU fan header for this single-cable setup."
        : "Connect the CPU cooler fan to the monitored CPU fan header. For twin fans, use the supplied splitter within the header rating.",
    "CPU cooling",
    "CPU_FAN",
    7,
  );
  if (kraken) {
    plug(
      "pumpPower",
      "Power the pump",
      "Connect the Kraken breakout cable to a PSU SATA power lead.",
      "Pump power",
      "SATA power",
      7,
    );
    plug(
      "pumpUsb",
      "Connect pump USB",
      "Align the keyed internal USB connector for pump control.",
      "Pump USB",
      "USB 2.0",
      7,
    );
  }

  if (parts[11]) {
    const n = parts[11].detail.includes("triple") ? 3 : 1;
    for (let j = 0; j < n; j++) {
      step(
        "fanFit" + j,
        "Position fan " + (j + 1),
        "Orient the airflow arrows before sliding the fan into the mount. Use front intake and rear exhaust for this exercise.",
        "Case fan",
        [[310, 246, "Fan frame"]],
        "place",
        "fan",
        11,
      );
      driver(
        "fans" + j,
        `Mount fan ${j + 1}`,
        "Match the airflow arrows to the intended intake or exhaust. Start the four fan screws in a cross pattern. Confirm that the blades spin freely.",
        [
          [186, 129],
          [434, 363],
          [434, 129],
          [186, 363],
        ],
        "fan",
        11,
      );
    }
  }
  if (parts[12]) {
    step(
      "hub",
      "Mount the fan hub",
      "Secure the hub behind the tray. Check the fan current limit per port and total load before connecting the fans.",
      "Fan hub",
      [[425, 290, "Hub mount"]],
      "place",
      "case",
      12,
    );
    plug(
      "hubPower",
      "Power the hub",
      "Connect the powered fan controller to the PSU peripheral lead.",
      "Hub power",
      "SATA power",
      12,
    );
    const usb = parts[12].name.includes("Commander");
    plug(
      "hubSignal",
      "Connect the hub",
      usb
        ? "Connect the Commander Core XT USB cable to an available internal USB 2.0 header."
        : "Connect the speed-control cable to a system fan header. Use the marked speed-sensing port for the first fan.",
      usb ? "Hub USB" : "Hub PWM",
      usb ? "USB 2.0" : "SYS_FAN",
      12,
    );
  }
  for (const side of [
    ...(frontRad ? [] : ["Intake"]),
    "Exhaust",
    ...(parts[11]
      ? Array.from(
          { length: parts[11].detail.includes("triple") ? 3 : 1 },
          (_, j) => "Extra " + (j + 1),
        )
      : []),
  ])
    plug(
      "case" + side,
      side + " fan",
      "Follow the plastic guide on the fan plug. Use an available chassis header or a rated hub. Use a compatible splitter if needed. The practice case includes intake and exhaust fans.",
      side + " motor",
      parts[12] ? "Fan hub" : "SYS_FAN",
      side.startsWith("Extra") ? 11 : 6,
    );
  if (parts[11]?.detail.includes("triple"))
    plug(
      "rgbFans",
      "Wire fan lighting",
      "Connect the lighting harness to its matching controller. Keep motor power separate.",
      "RGB lead",
      "RGB hub",
      11,
    );
  if (parts[13]) {
    step(
      "light",
      "Place lighting",
      "Secure the strips along the frame away from fan blades and vents.",
      "Light strip",
      [[529, 253, "Front edge"]],
      "place",
      "case",
      13,
    );
    const node = parts[13].name.includes("Corsair");
    plug(
      "rgb",
      "Connect lighting",
      node
        ? "Use the matching controller ports, then attach SATA power and the internal USB 2.0 cable."
        : "Check the arrow and voltage. A 5 V addressable plug must never go on a 12 V RGB header.",
      "LED strip",
      node ? "Node PRO" : "ARGB 5V",
      13,
    );
  }
  phase = 4;
  plug(
    "eps",
    "Power the CPU",
    "Use the CPU cable marked EPS or CPU. Join its 4+4 halves for the primary eight-pin socket. Check the manual for any additional CPU power sockets.",
    "EPS 4+4",
    "CPU_PWR",
    5,
  );
  plug(
    "atx",
    "Power the board",
    "Support the board and press the big 24-pin plug straight in until its latch engages. Check the PSU end too.",
    "Main power",
    "ATX 24",
    1,
  );
  for (const [key, lead, port] of [
    ["sw", "Power switch", "PWR_SW"],
    ["reset", "Reset switch", "RESET"],
    ["led", "Power LED", "PLED"],
    ["disk", "Drive LED", "HDD_LED"],
  ])
    plug(
      key,
      lead,
      "Use the exact front-panel diagram in the board manual. " +
        (key === "sw" || key === "reset"
          ? "Switches have no polarity."
          : "Match LED positive and negative markings.") +
        " Skip absent leads on a real case.",
      lead,
      port,
      6,
    );
  plug(
    "audio",
    "Connect front audio",
    "Find the keyed front audio header near the lower board edge. It may be labeled AAFP or JAUD1.",
    "HD AUDIO",
    "HD_AUDIO",
    6,
  );
  plug(
    "usb",
    "Connect front USB",
    "Match the wide front USB 3 cable to the shrouded internal USB header. Line up the blocked pin before inserting. Connect any separate USB 2 lead to its own keyed header. For USB-C, check for a compatible internal Type-E header.",
    "USB 3 cable",
    "USB 3.x",
    6,
  );

  phase = 5;
  if (!gpu.integrated) {
    step(
      "slots",
      "Open the GPU bay",
      "Identify the top full-length PCIe slot. Remove the corresponding rear slot covers for the width of the card. Release the slot latch.",
      "Remove covers",
      [
        [99, 277, "Slot covers"],
        [365, 264, "PCIe latch"],
      ],
      "slide",
      "case",
      3,
    );
    step(
      "gpu",
      "Seat the GPU",
      "Align the rear bracket and connector. Press straight down with even pressure until the latch engages. Keep the card supported.",
      "Graphics card",
      [[253, 267, "Top PCIe slot"]],
      "place",
      "case",
      3,
    );
    driver(
      "gpuLock",
      "Secure the bracket",
      "Fasten the rear bracket to the chassis. Use the mounting points on the actual bracket and support heavy cards.",
      [
        [99, 256],
        [99, 299],
      ],
      "case",
      3,
    );
    if (parts[15])
      step(
        "brace",
        "Support the GPU",
        "Set the support under a rigid edge without pushing the card upward or obstructing its fans.",
        "GPU brace",
        [[376, 325, "Card edge"]],
        "place",
        "case",
        15,
      );
    const pin16 = gpu.plug === 16;
    for (let j = 0; j < (String(gpu.plug).includes("×") ? 2 : 1); j++)
      plug(
        "gpuWire" + j,
        "Power the GPU",
        pin16
          ? "Use a compatible 16-pin cable or the supplied adapter with all required inputs. Seat it fully with no visible gap and avoid a sharp bend at the plug."
          : "Use a PCIe 6+2 lead for each eight-pin input. Follow the PSU and GPU manuals for separate cable requirements. Never use an EPS cable.",
        pin16 ? "GPU 16-pin" : "PCIe lead " + (j + 1),
        pin16 ? "16-pin GPU" : "PCIe 6+2",
        3,
      );
  }
  for (let i = 16; i <= 20; i++)
    if (parts[i]?.detail.startsWith("PCIe")) {
      step(
        "card" + i,
        "Fit expansion card",
        `Check for a free ${parts[i].detail.split(" · ")[0]} compatible slot and sufficient space below the GPU. Remove its slot cover and seat the card.`,
        "PCIe card",
        [[246, 307, "Expansion slot"]],
        "place",
        "case",
        i,
      );
      driver(
        "cardLock" + i,
        "Lock the bracket",
        "Secure the bracket with its screw. Check for any auxiliary power requirements in the card manual.",
        [[100, 324]],
        "case",
        i,
      );
      if (i === 16)
        plug(
          "bt",
          "Connect Bluetooth",
          "Connect the Wi-Fi card’s Bluetooth lead to an available internal USB header. Attach antennas to the rear after closing the case.",
          "Bluetooth",
          "USB 2.0",
          16,
        );
    }
  step(
    "ties",
    "Dress the cables",
    "Route slack behind the tray. Add ties without crushing wires. Keep all cables away from fan blades, sharp edges and hot surfaces.",
    "Cable tie",
    [
      [427, 101],
      [428, 247],
      [430, 392],
    ],
    "place",
    "case",
    6,
  );
  phase = 6;

  plug(
    "display",
    "Connect the display",
    "Connect a compatible display cable and choose its input on the monitor. " +
      (gpu.integrated
        ? "The selected CPU supplies graphics through the motherboard."
        : "Use the outputs on the discrete card for this build."),
    "Display",
    gpu.integrated ? "Board video" : "GPU video",
    parts[23] ? 23 : 3,
  );
  step(
    "input",
    "Attach input devices",
    "Plug in the keyboard and mouse or their receivers. Use a wired keyboard for setup if wireless pairing needs software.",
    "USB devices",
    [
      [184, 201, "Keyboard"],
      [436, 201, "Mouse"],
    ],
    "place",
    "boot",
    24,
  );
  if (parts[31])
    step(
      "ups",
      "Set up backup power",
      "Check wall load against both the UPS watt and VA ratings. Allow room for ventilation.",
      "UPS",
      [[310, 201, "Power station"]],
      "place",
      "device",
      31,
    );
  if (parts[32])
    step(
      "mat",
      "Set up the desk",
      "Lay the desk mat flat. Keep the PC on a stable surface with all intake vents clear.",
      "Desk mat",
      [[310, 404, "Desk surface"]],
      "place",
      "boot",
      32,
    );
  step(
    "mains",
    "Restore power",
    "Once the interior is clear and dry, connect the correct mains lead to a grounded outlet or suitable UPS. Set the PSU switch to I. Keep hands out of the case.",
    "Power cord",
    [
      [227, 235, "Connect AC"],
      [417, 238, "Switch to I"],
    ],
    "slide",
    "power",
    5,
  );
  step(
    "start",
    "Press power",
    "Slide the power switch to start the simulated PC. Allow time for memory training. Initial starts can take several minutes and include restarts.",
    "Power button",
    [[508, 43, "Start PC"]],
    "slide",
    "case",
    6,
  );

  step(
    "os",
    "Connect boot media",
    "After POST, verify the memory, storage, CPU temperature and fan readings in firmware. If cooling looks wrong, power down. Otherwise insert the OS installer and select it in the boot menu. Verify the target disk before installing.",
    "USB installer",
    [[310, 201, "USB port"]],
    "place",
    "boot",
  );
  step(
    "refit",
    "Replace the cover",
    "After testing, shut down and unplug the system again. Slide the panel into its guides without pinching wires.",
    "Side panel",
    [[310, 248, "Case rails"]],
    "place",
    "case",
    6,
  );
  driver(
    "close",
    "Refit the panels",
    "Tighten each fastener by hand until snug. Reconnect power only after securing the panels.",
    [
      [83, 54],
      [83, 459],
    ],
    "case",
    6,
  );
  const devices = [
    [
      19,
      "Video capture",
      "Connect the HDMI source to HDMI IN and the display to OUT. Connect USB capture devices to a suitable high-speed port.",
    ],
    [
      21,
      "External storage",
      "Connect the portable drive with its data cable. Eject the volume in the OS before unplugging.",
    ],
    [
      22,
      "Optical drive",
      "Attach the supplied USB power and data cable. Keep the tray clear.",
    ],
    [
      26,
      "Headset",
      "Connect the headset to its matching audio port or USB receiver. Choose the correct input and output in the OS.",
    ],
    [
      27,
      "Speakers",
      "Connect the audio source and the speaker power lead. Start with volume low.",
    ],
    [
      28,
      "Microphone",
      "Connect the USB microphone, or use an appropriate interface for XLR. Select the microphone as the input device.",
    ],
    [
      29,
      "Webcam",
      "Mount the camera on the display. Connect its USB lead and check camera permissions.",
    ],
    [
      30,
      "Controller",
      "Use a compatible data cable or pair over Bluetooth after installing drivers.",
    ],
  ];
  if (devices.some(([i]) => parts[i]))
    step(
      "desktop",
      "Connect peripherals",
      "With the panels secured, reconnect power and boot the installed OS for the following accessory setup exercise.",
      "Power button",
      [[508, 43, "Power up"]],
      "slide",
      "case",
      6,
    );
  for (const [i, title, info] of devices)
    if (parts[i])
      step(
        "desk" + i,
        title,
        info,
        "Accessory",
        [[310, 201, "Connect device"]],
        "place",
        "device",
        i,
      );
  return steps;
}
